/**
 * Parser for the Markdown outline format in `content/`. Pure TypeScript with no
 * Node or DOM imports, so it runs in the Vite plugin and in tests alike.
 *
 * Format (one topic per heading, `#` count = depth + 1):
 *
 *   ## Title {p1} {#optional-id}
 *   > Summary text (several `>` lines are joined)
 *   - Key idea (supports **bold** and `code`)
 *   ? Self-check question
 *   = Its answer, hidden until the reader asks (optional; must follow the question)
 *   ~ Related Title; Another Title; #or-an-id
 *   ```swift
 *   a code block, copied verbatim; a topic may have one block per language,
 *   ```               shown as tabs (e.g. the same example in Swift, Kotlin and Dart)
 *   | Header | Header |       one table per topic; the first row is the header,
 *   | --- | --- |             separator rows are skipped, `\|` escapes a pipe
 *   | cell | cell |
 */
import type { CodeSample, Priority, TopicRecord } from '../types';

export interface ContentFile {
  name: string;
  text: string;
}

export class ContentError extends Error {
  constructor(
    message: string,
    readonly file?: string,
    readonly line?: number,
  ) {
    super(file ? `${file}${line ? `:${line}` : ''}: ${message}` : message);
    this.name = 'ContentError';
  }
}

interface Draft {
  title: string;
  depth: number;
  summary: string;
  keys: string[];
  questions: string[];
  /** Answers aligned with `questions`; '' when a question has none. */
  answers: string[];
  /** Whether the last content line was a question, so an answer may follow. */
  afterQuestion?: boolean;
  relatedRefs: string[];
  priority?: Priority;
  explicitId?: string;
  code: CodeSample[];
  table?: string[][];
  tableEnded?: boolean;
  parent: Draft | null;
  id: string;
  file: string;
  line: number;
}

const HEADING = /^(#{1,6})\s+(.+?)\s*((?:\{[^}]*\}\s*)*)$/;
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TABLE_SEPARATOR = /^\|(?:\s*:?-{3,}:?\s*\|)+$/;

/** Splits `| a | b \| c |` into cells, honouring `\|` escapes. */
export function tableCells(line: string): string[] {
  const inner = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return inner.split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, '|'));
}

export function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/\+/g, ' plus ')
    .replace(/\//g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'topic';
}

function parseAttributes(raw: string, file: string, line: number): { priority?: Priority; id?: string } {
  const out: { priority?: Priority; id?: string } = {};
  const tokens = raw.replace(/[{}]/g, ' ').split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    if (/^p[123]$/.test(token)) out.priority = Number(token[1]) as Priority;
    else if (token.startsWith('#')) out.id = token.slice(1);
    else throw new ContentError(`Unknown heading attribute "${token}" (use p1, p2, p3 or #id)`, file, line);
  }
  return out;
}

export function parseContent(files: readonly ContentFile[]): TopicRecord[] {
  const drafts: Draft[] = [];
  let stack: Draft[] = [];
  let current: Draft | null = null;

  for (const file of files) {
    const lines = file.text.split(/\r?\n/);
    let fence: { lang: string; start: number; lines: string[] } | null = null;

    for (const [index, line] of lines.entries()) {
      const lineNo = index + 1;

      if (fence) {
        if (line.trim() === '```') {
          if (current) current.code.push({ l: fence.lang, src: fence.lines.join('\n').trimEnd() });
          fence = null;
        } else {
          fence.lines.push(line);
        }
        continue;
      }

      if (line.startsWith('```')) {
        if (!current) throw new ContentError('Code block before the first heading', file.name, lineNo);
        const lang = line.slice(3).trim() || 'text';
        if (current.code.some((c) => c.l === lang)) {
          throw new ContentError(`"${current.title}" already has a ${lang} code block (one block per language)`, file.name, lineNo);
        }
        fence = { lang, start: lineNo, lines: [] };
        continue;
      }

      const heading = HEADING.exec(line);
      if (heading) {
        const depth = heading[1].length - 1;
        if (depth === 0 && drafts.length > 0) throw new ContentError('Only one root (#) heading is allowed', file.name, lineNo);
        const parent = depth === 0 ? null : (stack[depth - 1] ?? null);
        if (depth > 0 && !parent) {
          throw new ContentError(`"${heading[2]}" skips a level: no parent heading above it`, file.name, lineNo);
        }
        const attrs = parseAttributes(heading[3] ?? '', file.name, lineNo);
        const draft: Draft = {
          title: heading[2].trim(),
          depth,
          summary: '',
          keys: [],
          questions: [],
          answers: [],
          relatedRefs: [],
          code: [],
          priority: attrs.priority,
          explicitId: attrs.id,
          parent,
          id: '',
          file: file.name,
          line: lineNo,
        };
        stack = stack.slice(0, depth);
        stack.push(draft);
        drafts.push(draft);
        current = draft;
        continue;
      }

      if (!line.trim()) {
        if (current?.table) current.tableEnded = true;
        continue;
      }
      if (!current) throw new ContentError('Text before the first heading', file.name, lineNo);

      if (line.startsWith('|')) {
        if (current.tableEnded) throw new ContentError(`"${current.title}" already has a table`, file.name, lineNo);
        if (TABLE_SEPARATOR.test(line.trim())) continue;
        const cells = tableCells(line);
        const width = current.table?.[0].length;
        if (width !== undefined && cells.length !== width) {
          throw new ContentError(`Table row has ${cells.length} cells, the header has ${width}`, file.name, lineNo);
        }
        (current.table ??= []).push(cells);
        continue;
      }
      if (current.table) current.tableEnded = true;

      if (line.startsWith('= ')) {
        if (!current.afterQuestion) throw new ContentError('An answer ("= ") must come right after its question ("? ")', file.name, lineNo);
        current.answers[current.answers.length - 1] = line.slice(2).trim();
        current.afterQuestion = false;
        continue;
      }
      current.afterQuestion = line.startsWith('? ');

      if (line.startsWith('> ')) current.summary = `${current.summary} ${line.slice(2).trim()}`.trim();
      else if (line.startsWith('- ')) current.keys.push(line.slice(2).trim());
      else if (line.startsWith('? ')) {
        current.questions.push(line.slice(2).trim());
        current.answers.push('');
      }
      else if (line.startsWith('~ ')) {
        current.relatedRefs.push(
          ...line
            .slice(2)
            .split(';')
            .map((s) => s.trim())
            .filter(Boolean),
        );
      } else {
        throw new ContentError(`Unrecognised line, expected "> ", "- ", "? ", "= ", "~ ", "| " or a heading: ${line}`, file.name, lineNo);
      }
    }

    if (fence) throw new ContentError('Code block is never closed', file.name, fence.start);
  }

  if (!drafts.length || drafts[0].depth !== 0) throw new ContentError('Content must start with a single root (#) heading');

  assignIds(drafts);
  return toRecords(drafts);
}

function domainOf(draft: Draft): Draft {
  let d = draft;
  while (d.depth > 1 && d.parent) d = d.parent;
  return d;
}

function assignIds(drafts: Draft[]): void {
  const used = new Set<string>();
  for (const d of drafts) {
    let id = d.explicitId;
    if (id) {
      if (used.has(id)) throw new ContentError(`Duplicate id "#${id}"`, d.file, d.line);
    } else if (d.depth === 0) {
      id = 'overview';
    } else if (d.depth === 1) {
      id = slugify(d.title);
    } else {
      const base = `${domainOf(d).id}-${slugify(d.title)}`;
      id = base;
      if (used.has(id) && d.parent) id = `${base}-${slugify(d.parent.title)}`;
      for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
    }
    if (!ID_PATTERN.test(id)) throw new ContentError(`Invalid id "${id}" (lowercase letters, digits and hyphens only)`, d.file, d.line);
    if (used.has(id)) throw new ContentError(`Duplicate id "${id}"`, d.file, d.line);
    used.add(id);
    d.id = id;
  }
}

function toRecords(drafts: Draft[]): TopicRecord[] {
  const byId = new Map(drafts.map((d) => [d.id, d]));
  const byTitle = new Map<string, Draft[]>();
  for (const d of drafts) byTitle.set(d.title, [...(byTitle.get(d.title) ?? []), d]);

  const resolveRef = (ref: string, from: Draft): string => {
    if (ref.startsWith('#')) {
      const target = byId.get(ref.slice(1));
      if (!target) throw new ContentError(`Related id "${ref}" does not exist`, from.file, from.line);
      return target.id;
    }
    const matches = byTitle.get(ref) ?? [];
    if (matches.length === 0) throw new ContentError(`Related topic "${ref}" does not exist`, from.file, from.line);
    if (matches.length > 1) throw new ContentError(`Related topic "${ref}" is ambiguous; refer to it by #id`, from.file, from.line);
    return matches[0].id;
  };

  return drafts.map((d) => {
    if (!d.summary) throw new ContentError(`"${d.title}" has no summary line ("> ...")`, d.file, d.line);
    const rec: TopicRecord = { id: d.id, pa: d.parent ? d.parent.id : null, d: d.depth, t: d.title, s: d.summary };
    if (d.priority) rec.p = d.priority;
    if (d.keys.length) rec.k = d.keys;
    if (d.questions.length) rec.q = d.questions;
    if (d.answers.some(Boolean)) rec.a = d.answers;
    if (d.relatedRefs.length) rec.r = d.relatedRefs.map((ref) => resolveRef(ref, d));
    if (d.code.length) rec.code = d.code;
    if (d.table) {
      if (d.table.length < 2) throw new ContentError(`"${d.title}" has a table with no body rows`, d.file, d.line);
      rec.tb = d.table;
    }
    return rec;
  });
}
