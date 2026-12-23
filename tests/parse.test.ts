import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ContentError, parseContent, slugify } from '../src/content/parse';

const md = (text: string, name = 'test.md') => [{ name, text: text.replace(/^\n/, '') }];

const SAMPLE = `
# Root
> The root summary.

## Backend
> Backend summary.

### Caching {p1}
> Keeping copies close.
- **Cache-aside**: load on miss
? When do you invalidate?
~ Load Balancing
\`\`\`python
# a comment, not a heading
- not a key idea
\`\`\`

### Load Balancing {p2} {#lb}
> Spreading requests.
`;

describe('parseContent', () => {
  it('builds records with ids, parents, priorities and fields', () => {
    const records = parseContent(md(SAMPLE));
    expect(records.map((r) => r.id)).toEqual(['overview', 'backend', 'backend-caching', 'lb']);
    const caching = records[2];
    expect(caching).toMatchObject({ pa: 'backend', d: 2, t: 'Caching', p: 1, k: ['**Cache-aside**: load on miss'], q: ['When do you invalidate?'], r: ['lb'] });
    expect(records[3].p).toBe(2);
  });

  it('pairs answers with the question right above them', () => {
    const [, topic] = parseContent(md('# R\n> r\n## A\n> a\n? One?\n= First.\n? Two?\n? Three?\n= Third.\n'));
    expect(topic.q).toEqual(['One?', 'Two?', 'Three?']);
    expect(topic.a).toEqual(['First.', '', 'Third.']);
  });

  it('omits answers when no question has one', () => {
    const [, topic] = parseContent(md('# R\n> r\n## A\n> a\n? One?\n'));
    expect(topic.a).toBeUndefined();
  });

  it('rejects an answer that does not follow a question', () => {
    expect(() => parseContent(md('# R\n> r\n## A\n> a\n- key\n= Orphan.\n'))).toThrow(ContentError);
    expect(() => parseContent(md('# R\n> r\n## A\n> a\n? Q?\n= One.\n= Two.\n'))).toThrow(/right after its question/);
  });

  it('keeps code blocks verbatim, including lines that look like markup', () => {
    const [, , caching] = parseContent(md(SAMPLE));
    expect(caching.code).toEqual([{ l: 'python', src: '# a comment, not a heading\n- not a key idea' }]);
  });

  it('keeps one code block per language, in order', () => {
    const [, topic] = parseContent(md('# R\n> r\n## A\n> a\n```swift\nlet a = 1\n```\n```kotlin\nval a = 1\n```\n```dart\nfinal a = 1;\n```\n'));
    expect(topic.code?.map((c) => c.l)).toEqual(['swift', 'kotlin', 'dart']);
  });

  it('parses tables, skipping the separator row and honouring escaped pipes', () => {
    const [, topic] = parseContent(md('# R\n> r\n## A\n> a\n| Op | Meaning |\n| --- | :---: |\n| `a \\|\\| b` | **or** |\n| `!a` | not |\n'));
    expect(topic.tb).toEqual([['Op', 'Meaning'], ['`a || b`', '**or**'], ['`!a`', 'not']]);
  });

  it('joins multi-line summaries', () => {
    const [root] = parseContent(md('# Root\n> first line\n> second line\n'));
    expect(root.s).toBe('first line second line');
  });

  it('continues the tree across files', () => {
    const records = parseContent([
      { name: '00.md', text: '# Root\n> r\n' },
      { name: '10.md', text: '## Data\n> d\n### SQL\n> s\n' },
    ]);
    expect(records.find((r) => r.t === 'SQL')?.pa).toBe('data');
  });

  it('disambiguates repeated titles with the parent slug', () => {
    const records = parseContent(md('# R\n> r\n## A\n> a\n### X\n> x\n#### Testing\n> t\n### Y\n> y\n#### Testing\n> t\n'));
    expect(records.filter((r) => r.t === 'Testing').map((r) => r.id)).toEqual(['a-testing', 'a-testing-y']);
  });

  it.each([
    ['unknown related titles', '# R\n> r\n## A\n> a\n~ Nope\n', /Related topic "Nope" does not exist/],
    ['missing summaries', '# R\n> r\n## A\n- key\n', /"A" has no summary/],
    ['skipped heading levels', '# R\n> r\n### Deep\n> d\n', /skips a level/],
    ['two code blocks in one language', '# R\n> r\n## A\n> a\n```js\n1\n```\n```js\n2\n```\n', /already has a js code block/],
    ['unclosed code blocks', '# R\n> r\n```js\nconst a = 1;\n', /never closed/],
    ['stray text', '# R\n> r\nplain text\n', /Unrecognised line/],
    ['unknown attributes', '# R\n> r\n## A {hot}\n> a\n', /Unknown heading attribute/],
    ['ragged table rows', '# R\n> r\n## A\n> a\n| x | y |\n| 1 |\n', /Table row has 1 cells, the header has 2/],
    ['a second table', '# R\n> r\n## A\n> a\n| x |\n| 1 |\n\n| y |\n| 2 |\n', /already has a table/],
    ['header-only tables', '# R\n> r\n## A\n> a\n| x |\n| --- |\n', /table with no body rows/],
  ])('rejects %s with file and line', (_label, text, message) => {
    expect(() => parseContent(md(text))).toThrow(ContentError);
    expect(() => parseContent(md(text))).toThrow(message);
    expect(() => parseContent(md(text))).toThrow(/^test\.md:\d+: /);
  });
});

describe('slugify', () => {
  it('produces URL-safe ids', () => {
    expect(slugify('Caching & CDN')).toBe('caching-and-cdn');
    expect(slugify('HTTP/1.1, HTTP/2, HTTP/3')).toBe('http-1-1-http-2-http-3');
    expect(slugify('C++')).toBe('c-plus-plus');
  });
});

describe('shipped content', () => {
  const dir = join(import.meta.dirname, '..', 'content');
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((name) => ({ name, text: readFileSync(join(dir, name), 'utf8') }));
  const records = parseContent(files);

  it('parses without errors into one tree', () => {
    expect(records.filter((r) => r.pa === null)).toHaveLength(1);
    expect(records.filter((r) => r.d === 1).map((r) => r.id)).toEqual(['ai', 'data', 'web-development', 'mobile-development', 'cloud-and-devops']);
    expect(records.length).toBeGreaterThan(250);
  });

  it('gives every topic below the areas a priority', () => {
    expect(records.filter((r) => r.d >= 2 && !r.p).map((r) => r.t)).toEqual([]);
  });

  it('answers every self-check question', () => {
    const unanswered = records.flatMap((r) => (r.q ?? []).filter((_, i) => !r.a?.[i]).map((q) => `${r.t}: ${q}`));
    expect(unanswered).toEqual([]);
  });
});
