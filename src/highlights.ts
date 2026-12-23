/** A highlighted span of a topic's panel text, stored as offsets into the panel body's text. */
export interface Highlight {
  id: string;
  start: number;
  end: number;
  /** The highlighted text, used to find the span again if the panel's text has shifted. */
  text: string;
}

/** Highlights per topic id, kept in localStorage when it's available. */
export class HighlightStore {
  private data: Record<string, Highlight[]> = {};

  constructor(private readonly key: string) {
    try {
      const raw = localStorage.getItem(key);
      const parsed: unknown = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        for (const [topic, list] of Object.entries(parsed)) {
          if (Array.isArray(list)) this.data[topic] = list.filter(isHighlight);
        }
      }
    } catch {
      // Storage blocked or corrupt: start empty.
    }
  }

  get(topic: string): readonly Highlight[] {
    return this.data[topic] ?? [];
  }

  add(topic: string, h: Highlight): void {
    (this.data[topic] ??= []).push(h);
    this.save();
  }

  remove(topic: string, id: string): void {
    const list = this.data[topic]?.filter((h) => h.id !== id);
    if (list?.length) this.data[topic] = list;
    else delete this.data[topic];
    this.save();
  }

  private save(): void {
    try {
      localStorage.setItem(this.key, JSON.stringify(this.data));
    } catch {
      // Ignore: highlights just won't survive a reload.
    }
  }
}

const isHighlight = (h: unknown): h is Highlight => {
  const o = h as Highlight;
  return Boolean(o) && typeof o.id === 'string' && typeof o.start === 'number' && typeof o.end === 'number' && typeof o.text === 'string';
};

/** Character offset of a DOM position within `root`'s text. */
function textOffset(root: Node, node: Node, offset: number): number {
  const range = document.createRange();
  range.setStart(root, 0);
  range.setEnd(node, offset);
  return range.toString().length;
}

/** Wraps root's text between `start` and `end` in `<mark class="hl">`, one per text node it crosses. */
function wrap(root: HTMLElement, start: number, end: number, id: string): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const pieces: { node: Text; from: number; to: number }[] = [];
  let pos = 0;
  for (let n = walker.nextNode() as Text | null; n && pos < end; n = walker.nextNode() as Text | null) {
    const len = n.data.length;
    const from = Math.max(start - pos, 0);
    const to = Math.min(end - pos, len);
    // Skip the whitespace between block elements and text inside buttons (topic links, tabs).
    if (from < to && n.data.slice(from, to).trim() && !n.parentElement?.closest('button')) pieces.push({ node: n, from, to });
    pos += len;
  }
  for (const { node, from, to } of pieces) {
    const middle = from > 0 ? node.splitText(from) : node;
    middle.splitText(to - from);
    const mark = document.createElement('mark');
    mark.className = 'hl';
    mark.dataset.hl = id;
    middle.replaceWith(mark);
    mark.append(middle);
  }
}

function unwrap(root: HTMLElement, id: string): void {
  root.querySelectorAll<HTMLElement>(`mark.hl[data-hl="${CSS.escape(id)}"]`).forEach((mark) => {
    const parent = mark.parentNode;
    mark.replaceWith(...mark.childNodes);
    parent?.normalize();
  });
}

/**
 * Lets the reader highlight text in the panel body: select text, then press the
 * "Highlight" button that appears. Clicking a highlight offers to remove it.
 */
export class Highlighter {
  private readonly pop: HTMLButtonElement;
  /** What the floating button does when pressed. */
  private action: (() => void) | null = null;

  constructor(
    private readonly body: HTMLElement,
    private readonly store: HighlightStore,
    private readonly topic: () => string | null,
  ) {
    this.pop = document.createElement('button');
    this.pop.type = 'button';
    this.pop.className = 'hlpop';
    this.pop.hidden = true;
    document.body.append(this.pop);
    // Keep the text selection alive while the button is pressed.
    this.pop.addEventListener('pointerdown', (e) => e.preventDefault());
    this.pop.addEventListener('click', () => {
      this.action?.();
      this.hide();
    });

    body.addEventListener('pointerup', () => window.setTimeout(() => this.onSelect(), 0));
    body.addEventListener('keyup', (e) => e.shiftKey && this.onSelect());
    body.addEventListener('scroll', () => this.hide(), { passive: true });
    body.addEventListener('click', (e) => {
      const mark = (e.target as Element).closest<HTMLElement>('mark.hl');
      if (mark && document.getSelection()?.isCollapsed) this.offerRemove(mark);
    });
    document.addEventListener('pointerdown', (e) => {
      if (e.target !== this.pop && !body.contains(e.target as Node)) this.hide();
    });
    window.addEventListener('resize', () => this.hide());
  }

  /** Re-applies the topic's saved highlights after the panel body is rendered. */
  restore(): void {
    this.hide();
    const topic = this.topic();
    if (!topic) return;
    const text = this.body.textContent ?? '';
    for (const h of this.store.get(topic)) {
      let start = h.start;
      if (text.slice(start, h.end) !== h.text) start = text.indexOf(h.text);
      if (start >= 0) wrap(this.body, start, start + h.text.length, h.id);
    }
  }

  hide(): void {
    this.pop.hidden = true;
    this.action = null;
  }

  private onSelect(): void {
    const sel = document.getSelection();
    const topic = this.topic();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !topic) return;
    const range = sel.getRangeAt(0);
    if (!this.body.contains(range.commonAncestorContainer) || !range.toString().trim()) return;
    this.show('Highlight', range.getBoundingClientRect(), () => {
      const start = textOffset(this.body, range.startContainer, range.startOffset);
      const end = textOffset(this.body, range.endContainer, range.endOffset);
      const text = range.toString();
      const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      wrap(this.body, start, end, id);
      // Only keep it if something visible was wrapped (e.g. not just a button label).
      if (this.body.querySelector(`mark.hl[data-hl="${id}"]`)) this.store.add(topic, { id, start, end, text });
      sel.removeAllRanges();
    });
  }

  private offerRemove(mark: HTMLElement): void {
    const id = mark.dataset.hl;
    const topic = this.topic();
    if (!id || !topic) return;
    this.show('Remove highlight', mark.getBoundingClientRect(), () => {
      unwrap(this.body, id);
      this.store.remove(topic, id);
    });
  }

  private show(label: string, at: DOMRect, action: () => void): void {
    this.action = action;
    this.pop.textContent = label;
    this.pop.hidden = false;
    const w = this.pop.offsetWidth;
    const h = this.pop.offsetHeight;
    const left = Math.min(Math.max(at.left + at.width / 2 - w / 2, 8), window.innerWidth - w - 8);
    const top = at.top - h - 8 >= 8 ? at.top - h - 8 : at.bottom + 8;
    this.pop.style.left = `${left}px`;
    this.pop.style.top = `${top}px`;
  }
}
