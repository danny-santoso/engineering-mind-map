import { DRAG_QUERY, HIGHLIGHT_STORAGE_KEY, PRIORITY_LABEL, SHEET_QUERY } from './config';
import { makeDraggable } from './drag';
import { highlight } from './highlight';
import { Highlighter, HighlightStore } from './highlights';
import { escapeHtml as esc, firstSentence, inlineMarkdown as md } from './markdown';
import type { LearnedStore } from './storage';
import { ancestors, descendants, type Tree } from './tree';
import type { CodeSample, Question, TopicNode } from './types';

export interface PanelElements {
  root: HTMLElement;
  crumbs: HTMLElement;
  body: HTMLElement;
  footer: HTMLElement;
  /** The header strip the panel is dragged by. */
  header: HTMLElement;
  closeButton: HTMLElement;
}

/**
 * The reading panel. Navigation links carry `data-go="<id>"`; the app handles
 * those clicks globally so the panel never needs to know about the map.
 */
export class Panel {
  isOpen = false;
  private current: TopicNode | null = null;
  /** Language of the last code tab the reader picked, so the next topic opens on it too. */
  private codeLang: string | null = null;
  private readonly highlighter: Highlighter;
  private readonly drag: { reset(): void };

  constructor(
    private readonly els: PanelElements,
    private readonly tree: Tree,
    private readonly learned: LearnedStore,
    private readonly onLearnedChange: (id: string) => void,
  ) {
    els.closeButton.addEventListener('click', () => this.close());
    this.highlighter = new Highlighter(els.body, new HighlightStore(HIGHLIGHT_STORAGE_KEY), () => this.current?.id ?? null);
    // With a mouse or trackpad the docked panel can be moved and resized; on touch devices and as a bottom sheet it stays put.
    this.drag = makeDraggable(els.root, els.header, () => window.matchMedia(DRAG_QUERY).matches && !window.matchMedia(SHEET_QUERY).matches);
    els.footer.addEventListener('change', (e) => {
      const input = e.target as HTMLInputElement;
      if (input.id !== 'learned' || !this.current) return;
      this.learned.set(this.current.id, input.checked);
      this.onLearnedChange(this.current.id);
    });
    els.body.addEventListener('click', (e) => {
      const target = e.target as Element;
      const tab = target.closest<HTMLButtonElement>('[data-tab]');
      if (tab) {
        this.showTab(tab);
        return;
      }
      const reveal = target.closest<HTMLButtonElement>('[data-answer]');
      if (reveal) {
        const answer = reveal.nextElementSibling as HTMLElement | null;
        if (!answer) return;
        answer.hidden = !answer.hidden;
        reveal.setAttribute('aria-expanded', String(!answer.hidden));
        reveal.textContent = answer.hidden ? 'Show answer' : 'Hide answer';
        return;
      }
      const button = target.closest<HTMLButtonElement>('[data-copy]');
      const sample = this.current?.code[Number(button?.closest('figure')?.dataset.active ?? 0)];
      if (button && sample) void this.copy(button, sample.src);
    });
  }

  open(node: TopicNode): void {
    this.current = node;
    const { root, crumbs, body, footer } = this.els;
    root.style.setProperty('--c', `var(${node.color})`);
    crumbs.innerHTML = this.crumbsHtml(node);
    body.innerHTML = node.parent ? this.topicHtml(node) : this.rootHtml();
    this.highlighter.restore();
    footer.innerHTML = this.footerHtml(node);
    footer.hidden = !footer.innerHTML;
    body.scrollTop = 0;
    if (!this.isOpen) {
      this.isOpen = true;
      root.classList.add('open');
      root.setAttribute('aria-hidden', 'false');
    }
  }

  /**
   * Full breadcrumb, plus a one-line short form for small screens: `… / Parent / Current`,
   * where `…` goes one level further up. CSS shows one or the other.
   */
  private crumbsHtml(node: TopicNode): string {
    const up = ancestors(node);
    const sep = '<span class="sep" aria-hidden="true">/</span>';
    const link = (a: TopicNode, label = esc(a.title), title = '') =>
      `<button type="button" class="crumb" data-go="${a.id}"${title ? ` title="${esc(title)}" aria-label="${esc(title)}"` : ''}>${label}</button>`;
    const current = `<span class="crumb current" aria-current="page">${esc(node.title)}</span>`;
    const full = up.map((a) => link(a) + sep).join('') + current;
    let short = full;
    if (up.length > 1) {
      const parent = up[up.length - 1];
      const above = up[up.length - 2];
      short = link(above, '…', `Up to ${above.title}`) + sep + link(parent) + sep + current;
    }
    return `<span class="crumbs-full">${full}</span><span class="crumbs-short">${short}</span>`;
  }

  close(): void {
    this.isOpen = false;
    this.highlighter.hide();
    this.drag.reset();
    this.els.root.classList.remove('open');
    this.els.root.setAttribute('aria-hidden', 'true');
  }

  /** Switches a code figure to the tab's language and remembers it for the next topic. */
  private showTab(tab: HTMLButtonElement): void {
    const figure = tab.closest('figure');
    if (!figure) return;
    const index = tab.dataset.tab ?? '0';
    figure.dataset.active = index;
    figure.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    figure.querySelectorAll<HTMLElement>('[data-pane]').forEach((p) => (p.hidden = p.dataset.pane !== index));
    this.codeLang = this.current?.code[Number(index)]?.l ?? this.codeLang;
  }

  private codeHtml(samples: CodeSample[]): string {
    const found = samples.findIndex((c) => c.l === this.codeLang);
    const active = found < 0 ? 0 : found;
    const label =
      samples.length > 1
        ? `<div class="code-tabs" role="tablist" aria-label="Language">${samples
            .map((c, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${i === active}">${esc(c.l)}</button>`)
            .join('')}</div>`
        : `<span>${esc(samples[0].l)}</span>`;
    const panes = samples
      .map((c, i) => `<pre data-pane="${i}"${i === active ? '' : ' hidden'}><code>${highlight(c.src, c.l)}</code></pre>`)
      .join('');
    return `<figure class="code" data-active="${active}"><div class="code-h">${label}<button type="button" data-copy>Copy</button></div>${panes}</figure>`;
  }

  private async copy(button: HTMLButtonElement, text: string): Promise<void> {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      ok = false;
    }
    button.textContent = ok ? 'Copied' : 'Copy failed';
    window.setTimeout(() => (button.textContent = 'Copy'), 1600);
  }

  private priorityIcon(node: TopicNode): string {
    if (this.learned.has(node.id)) {
      return '<svg viewBox="0 0 10 10" aria-hidden="true"><path class="ck" d="M1.5 5.3l2.4 2.4L8.6 2.6"/></svg>';
    }
    const r = node.priority === 3 ? 2.8 : node.priority === 2 ? 3.4 : 4;
    return `<svg viewBox="0 0 10 10" aria-hidden="true"><circle class="pd p${node.priority ?? 1}" cx="5" cy="5" r="${r}"/></svg>`;
  }

  private progressHtml(node: TopicNode): string {
    const all = descendants(node);
    const done = this.learned.count(all);
    const pct = all.length ? Math.round((done / all.length) * 100) : 0;
    return `<div class="progress">
      <div class="bar-o" role="progressbar" aria-valuemin="0" aria-valuemax="${all.length}" aria-valuenow="${done}" aria-label="Topics marked as understood"><div class="bar-i" style="width:${pct}%"></div></div>
      <p>${done} of ${all.length} topics marked as understood</p></div>`;
  }

  private kidsHtml(node: TopicNode): string {
    const items = node.kids.map((c) => {
      const meta = c.descendantCount ? `${c.descendantCount} inside` : c.priority ? PRIORITY_LABEL[c.priority] : '';
      return `<button type="button" class="kid" data-go="${c.id}" style="--c:var(${c.color})">
        ${this.priorityIcon(c)}<span class="kt">${esc(c.title)}</span><span class="kc">${meta}</span>
        <span class="ks">${md(firstSentence(c.summary))}</span></button>`;
    });
    return `<div class="kids">${items.join('')}</div>`;
  }

  private topicHtml(n: TopicNode): string {
    const isDomain = n.depth === 1;
    let h = '<div class="meta">';
    if (n.priority) h += `<span class="tag p${n.priority}">${PRIORITY_LABEL[n.priority]}</span>`;
    if (n.domain && !isDomain) h += `<span class="tag dtag">${esc(n.domain.title)}</span>`;
    if (n.kids.length) {
      const more = n.descendantCount > n.kids.length ? ` · ${n.descendantCount} topics in total` : '';
      h += `<span class="count">${n.kids.length} subtopic${n.kids.length > 1 ? 's' : ''}${more}</span>`;
    }
    h += `</div><h2 class="pt">${esc(n.title)}</h2><p class="lede">${md(n.summary)}</p>`;
    if (isDomain) h += this.progressHtml(n);
    if (n.keys.length) {
      h += `<section><h3>${isDomain ? 'The big picture' : 'Key ideas'}</h3><ul class="keys">${n.keys.map((k) => `<li>${md(k)}</li>`).join('')}</ul></section>`;
    }
    if (n.table) {
      const [head, ...body] = n.table;
      const row = (cells: string[], tag: string) => `<tr>${cells.map((c) => `<${tag}>${md(c)}</${tag}>`).join('')}</tr>`;
      h += `<section><h3>At a glance</h3><div class="tbl"><table><thead>${row(head, 'th')}</thead>
        <tbody>${body.map((r) => row(r, 'td')).join('')}</tbody></table></div></section>`;
    }
    if (n.code.length) h += `<section><h3>In code</h3>${this.codeHtml(n.code)}</section>`;
    if (n.questions.length) {
      const item = (q: Question, i: number) =>
        q.answer
          ? `<li>${md(q.text)}<button type="button" class="qbtn" data-answer aria-expanded="false" aria-controls="ans-${i}">Show answer</button>
            <p class="ans" id="ans-${i}" hidden>${md(q.answer)}</p></li>`
          : `<li>${md(q.text)}</li>`;
      const anyAnswer = n.questions.some((q) => q.answer);
      h += `<section><h3>Check yourself</h3><ol class="qs">${n.questions.map(item).join('')}</ol>
        <p class="qhint">If you can answer these out loud, you understand the topic.${anyAnswer ? ' Try first, then show the answer to check.' : ''}</p></section>`;
    }
    if (n.kids.length) h += `<section><h3>Go deeper</h3>${this.kidsHtml(n)}</section>`;
    if (n.related.length) {
      const chips = n.related
        .map((id) => this.tree.byId.get(id))
        .filter((r): r is TopicNode => Boolean(r))
        .map((r) => `<button type="button" class="chip" data-go="${r.id}" style="--c:var(${r.color})"><i></i>${esc(r.title)}</button>`);
      h += `<section><h3>Connected topics</h3><div class="rel">${chips.join('')}</div></section>`;
    }
    return h;
  }

  private rootHtml(): string {
    const root = this.tree.root;
    const topicCount = this.tree.order.length - 1 - root.kids.length;
    const domains = root.kids.map((d) => {
      const all = descendants(d);
      const done = this.learned.count(all);
      return `<button type="button" class="dom" data-go="${d.id}" style="--c:var(${d.color})">
        <span class="dt">${esc(d.title)}</span><span class="ds">${md(firstSentence(d.summary))}</span>
        <span class="dm">${d.kids.length} areas · ${all.length} topics${done ? ` · ${done} understood` : ''}</span></button>`;
    });
    return `<div class="meta"><span class="count">${root.kids.length} domains · ${topicCount} topics</span></div>
      <h2 class="pt">${esc(root.title)}</h2><p class="lede">${md(root.summary)}</p>
      <section><h3>Domains</h3><div class="doms">${domains.join('')}</div></section>
      <section><h3>How to use this map</h3><ol class="howto">
        <li>Click a node to open it here and reveal what's inside. Click it again to fold it.</li>
        <li>Use <b>Go deeper</b> to drill down; every topic has key ideas, and many have code and self-check questions with answers you can reveal.</li>
        <li>Dots show priority: <b>Core</b> (know it well), <b>Important</b> (know how it works), <b>Deep dive</b> (specialist depth).</li>
        <li>Select any text in this panel to <b>highlight</b> it; click a highlight to remove it. Highlights stay in this browser.</li>
        <li>Drag the panel by its top bar to move it, or by its edges and corners to resize it; double-click the bar to put it back.</li>
        <li>Tick <b>I understand this</b> to track progress in each domain. Progress stays in this browser.</li>
        <li>Press <b>/</b> to search, <b>Esc</b> to close this panel.</li>
      </ol></section>`;
  }

  private footerHtml(n: TopicNode): string {
    if (!n.parent) return '';
    const siblings = n.parent.kids;
    const i = siblings.indexOf(n);
    const prev = siblings[i - 1];
    const next = siblings[i + 1];
    const navButton = (target: TopicNode | undefined, label: string, text: string) =>
      target
        ? `<button type="button" data-go="${target.id}" title="${esc(target.title)}" aria-label="${label}: ${esc(target.title)}">${text}</button>`
        : `<button type="button" disabled aria-label="${label}">${text}</button>`;
    const learn =
      n.depth >= 2
        ? `<label class="learn"><input type="checkbox" id="learned" ${this.learned.has(n.id) ? 'checked' : ''}> I understand this</label>`
        : '';
    return `${learn}<div class="nav">${navButton(prev, 'Previous topic', '← Prev')}${navButton(next, 'Next topic', 'Next →')}</div>`;
  }
}
