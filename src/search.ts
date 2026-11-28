import { escapeHtml as esc, plainText } from './markdown';
import { ancestors, type Tree } from './tree';
import type { TopicNode } from './types';

interface Entry {
  node: TopicNode;
  title: string;
  body: string;
}

interface Hit {
  node: TopicNode;
  score: number;
  titleHit: boolean;
}

const MAX_RESULTS = 14;
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Ranks topics: every term must appear; title matches beat summary/key-idea matches. */
export function searchTopics(entries: readonly Entry[], query: string): Hit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const terms = q.split(/\s+/);
  const hits: Hit[] = [];
  for (const e of entries) {
    let score = 0;
    let titleHit = false;
    let matched = true;
    for (const term of terms) {
      if (e.title.startsWith(term) || e.title.includes(` ${term}`)) {
        score += 30;
        titleHit = true;
      } else if (e.title.includes(term)) {
        score += 18;
        titleHit = true;
      } else if (e.body.includes(term)) {
        score += 4;
      } else {
        matched = false;
        break;
      }
    }
    if (!matched) continue;
    if (e.title === q) score += 100;
    hits.push({ node: e.node, score: score - e.node.depth * 0.5, titleHit });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS);
}

export function buildSearchIndex(tree: Tree): Entry[] {
  return tree.order.map((node) => ({
    node,
    title: node.title.toLowerCase(),
    body: plainText([node.summary, ...node.keys].join(' ')).toLowerCase(),
  }));
}

/** Search box with a keyboard-navigable result list. */
export class SearchBox {
  private readonly entries: Entry[];
  private hits: Hit[] = [];
  private active = -1;

  constructor(
    private readonly input: HTMLInputElement,
    private readonly list: HTMLElement,
    tree: Tree,
    private readonly onChoose: (id: string) => void,
  ) {
    this.entries = buildSearchIndex(tree);
    input.addEventListener('input', () => this.update());
    input.addEventListener('focus', () => {
      if (input.value.trim().length > 1) this.update();
    });
    input.addEventListener('keydown', (e) => this.onKey(e));
    list.addEventListener('click', (e) => {
      const button = (e.target as Element).closest<HTMLElement>('[data-hit]');
      if (button?.dataset.hit) this.choose(button.dataset.hit);
    });
    document.addEventListener('pointerdown', (e) => {
      if (!(e.target as Element).closest('.search')) this.hide();
    });
  }

  focus(): void {
    this.input.focus();
    this.input.select();
  }

  private onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.move(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.move(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const hit = this.hits[this.active];
      if (hit) this.choose(hit.node.id);
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      if (this.input.value) {
        this.input.value = '';
        this.update();
      } else {
        this.input.blur();
      }
    }
  }

  private update(): void {
    const q = this.input.value;
    this.hits = searchTopics(this.entries, q);
    this.active = this.hits.length ? 0 : -1;
    if (q.trim().length < 2) {
      this.hide();
      return;
    }
    this.list.innerHTML = this.hits.length
      ? this.hits.map((h, i) => this.resultHtml(h, i, q)).join('')
      : `<div class="res-empty">No topics match “${esc(q.trim())}”. Try a broader word.</div>`;
    this.list.classList.add('show');
    this.input.setAttribute('aria-expanded', 'true');
  }

  private resultHtml(hit: Hit, index: number, q: string): string {
    const n = hit.node;
    const path = ancestors(n)
      .slice(1)
      .map((a) => a.title)
      .join(' / ');
    const sub = hit.titleHit ? esc(path || 'Domain') : `${esc(path)} · ${this.mark(this.snippet(n, q), q)}`;
    return `<button type="button" class="res" role="option" id="res-${index}" data-hit="${n.id}" aria-selected="${index === this.active}" style="--c:var(${n.color})">
      <i></i><span class="rt">${this.mark(n.title, q)}</span><span class="rp">${sub}</span></button>`;
  }

  private move(delta: number): void {
    if (!this.hits.length) return;
    this.active = (this.active + delta + this.hits.length) % this.hits.length;
    this.list.querySelectorAll('.res').forEach((b, i) => b.setAttribute('aria-selected', String(i === this.active)));
    document.getElementById(`res-${this.active}`)?.scrollIntoView({ block: 'nearest' });
  }

  private choose(id: string): void {
    this.hide();
    this.input.value = '';
    this.input.blur();
    this.onChoose(id);
  }

  private hide(): void {
    this.list.classList.remove('show');
    this.input.setAttribute('aria-expanded', 'false');
  }

  private mark(text: string, q: string): string {
    const terms = q
      .trim()
      .split(/\s+/)
      .filter((t) => t.length > 1)
      .map(escapeRegExp);
    if (!terms.length) return esc(text);
    const re = new RegExp(`(${terms.join('|')})`, 'gi');
    return text
      .split(re)
      .map((part, i) => (i % 2 ? `<mark>${esc(part)}</mark>` : esc(part)))
      .join('');
  }

  private snippet(n: TopicNode, q: string): string {
    const term = q.trim().split(/\s+/)[0].toLowerCase();
    const source = plainText([n.summary, ...n.keys].join(' · '));
    const at = source.toLowerCase().indexOf(term);
    if (at < 0) return '';
    const from = Math.max(0, at - 40);
    const to = Math.min(source.length, at + term.length + 60);
    return (from > 0 ? '…' : '') + source.slice(from, to) + (to < source.length ? '…' : '');
  }
}
