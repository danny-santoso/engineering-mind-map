import { FONT_FACES, SHEET_QUERY, STORAGE_KEY } from './config';
import { boundsOf, computeLayout, visibleKids, type Positions } from './layout';
import { bindGestures } from './map/gestures';
import { MapRenderer, type Decorations } from './map/renderer';
import { Viewport, type FitOptions } from './map/viewport';
import { Panel } from './panel';
import { SearchBox } from './search';
import { LearnedStore } from './storage';
import { buildTree, descendants, type Tree } from './tree';
import type { Rect, TopicNode, TopicRecord } from './types';

/** How much of the map the "Show" buttons reveal: 1 domains … 4 everything. 0 = custom. */
type Level = 0 | 1 | 2 | 3 | 4;

/** False when the panel is a bottom sheet (phones in portrait). */
const isWide = () => !window.matchMedia(SHEET_QUERY).matches;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function el<T extends Element = HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Missing element #${id} in index.html`);
  return found as unknown as T;
}

export class App {
  private readonly tree: Tree;
  private readonly learned = new LearnedStore(STORAGE_KEY);
  private expanded = new Set<string>();
  private selected: string | null = null;
  private focusedDomain: string | null = null;
  private positions: Positions = new Map();

  private readonly svg = el<SVGSVGElement>('map');
  private readonly panelEl = el('panel');
  private readonly renderer: MapRenderer;
  private readonly viewport: Viewport;
  private readonly panel: Panel;
  private search: SearchBox | null = null;

  constructor(records: readonly TopicRecord[]) {
    this.tree = buildTree(records);
    this.renderer = new MapRenderer(el<SVGGElement>('nodes'), el<SVGGElement>('links'), (id) => this.tree.byId.get(id), reducedMotion);
    this.viewport = new Viewport(this.svg, el<SVGGElement>('viewport'), el('stage'), () => this.visibleRect(), reducedMotion);
    this.panel = new Panel(
      { root: this.panelEl, crumbs: el('crumbs'), body: el('pbody'), footer: el('pfoot'), header: el('phead'), closeButton: el('close') },
      this.tree,
      this.learned,
      () => this.renderer.decorate(this.decorations()),
    );
  }

  async start(): Promise<void> {
    // Wait (briefly) for web fonts so pill widths are measured with the real typeface.
    const fonts = Promise.all(FONT_FACES.map((f) => document.fonts.load(f).catch(() => null)));
    await Promise.race([fonts, new Promise((resolve) => setTimeout(resolve, 2500))]);
    this.renderer.measure(this.tree.order);

    this.search = new SearchBox(el<HTMLInputElement>('q'), el('results'), this.tree, (id) => this.jumpTo(id));
    this.renderDomainChips();
    this.bindControls();
    bindGestures(this.svg, this.viewport, {
      onTap: (target) => this.onTap(target),
      onBackgroundDoubleClick: () => this.fitAll(),
    });

    const { root } = this.tree;
    el('stats').textContent = `${this.tree.order.length - 1 - root.kids.length} topics · ${root.kids.length} domains`;
    el('overlay').hidden = true;

    // Phones start with domains only; larger screens show every area.
    const level: Level = isWide() ? 2 : 1;
    this.expanded = this.expansionFor(level);
    this.setLevelPressed(level);

    const startId = this.idFromHash() ?? root.id;
    this.selected = startId;
    this.expandPathTo(startId);
    if (startId !== root.id) this.setLevelPressed(0);
    this.render(true);

    if (isWide() || startId !== root.id) this.panel.open(this.node(startId));
    if (startId === root.id) this.fitAll({ instant: true });
    else this.focusOn(startId, { instant: true });
  }

  /* ---------- actions ---------- */

  private select(id: string, opts: { reveal?: boolean } = {}): void {
    const node = this.tree.byId.get(id);
    if (!node) return;
    this.expandPathTo(id);
    this.selected = id;
    this.render();
    this.panel.open(node);
    if (opts.reveal !== false) this.reveal(id);
    this.setHash(id);
  }

  private toggle(id: string): void {
    const node = this.node(id);
    if (!node.kids.length || !node.parent) return;
    if (this.expanded.has(id)) this.expanded.delete(id);
    else this.expanded.add(id);
    this.setLevelPressed(0);
    this.render();
    if (this.expanded.has(id)) this.reveal(id);
  }

  /** Click/Enter on a node: first press opens it, a second press on the open node folds it. */
  private activate(id: string): void {
    const node = this.node(id);
    if (!node.parent) {
      this.select(id, { reveal: false });
      return;
    }
    if (this.selected === id && this.panel.isOpen && node.kids.length) {
      this.toggle(id);
      return;
    }
    if (!this.expanded.has(id)) this.setLevelPressed(0);
    this.select(id);
  }

  private setLevel(level: Level): void {
    this.expanded = this.expansionFor(level);
    this.setLevelPressed(level);
    this.setFocusedDomain(null);
    this.render();
    this.fitAll();
  }

  private focusDomain(id: string): void {
    if (this.focusedDomain === id) {
      this.setLevel(2);
      return;
    }
    const domain = this.node(id);
    this.expanded = new Set([this.tree.root.id, id, ...domain.kids.filter((k) => k.kids.length).map((k) => k.id)]);
    this.setLevelPressed(0);
    this.setFocusedDomain(id);
    this.selected = id;
    this.render();
    this.panel.open(domain);
    this.setHash(id);
    this.fitNodes([domain, ...descendants(domain)], { maxK: 1 });
  }

  /** From search: open the topic, zoom to its neighbourhood and pulse it. */
  private jumpTo(id: string): void {
    this.setLevelPressed(0);
    this.select(id, { reveal: false });
    this.focusOn(id);
    window.setTimeout(() => this.renderer.flash(id), 120);
  }

  /* ---------- rendering & camera ---------- */

  private decorations(): Decorations {
    return { selected: this.selected, expanded: this.expanded, isLearned: (id) => this.learned.has(id) };
  }

  private render(instant = false): void {
    this.positions = computeLayout(this.tree.root, this.expanded);
    this.renderer.render(this.positions, this.decorations(), instant);
  }

  private visibleRect(): Rect {
    const r = this.svg.getBoundingClientRect();
    let w = r.width;
    let h = r.height;
    if (this.panel.isOpen && !isWide()) {
      h -= this.panelEl.offsetHeight + 16; // bottom sheet covers the controls too
    } else {
      if (this.panel.isOpen) w -= this.panelEl.offsetWidth + 24;
      h -= isWide() ? 76 : 70; // bottom controls
    }
    return { x: 0, y: 0, w: Math.max(w, 120), h: Math.max(h, 120) };
  }

  private fitNodes(nodes: Iterable<TopicNode>, opts: FitOptions = {}): void {
    const b = boundsOf(nodes, this.positions);
    if (b) this.viewport.fit(b, opts);
  }

  private fitAll(opts: FitOptions = {}): void {
    this.fitNodes(
      [...this.positions.keys()].map((id) => this.node(id)),
      opts,
    );
  }

  /** Fit the node, its parent, siblings and visible children. */
  private focusOn(id: string, opts: FitOptions = {}): void {
    const node = this.node(id);
    const near = [node, ...visibleKids(node, this.expanded)];
    if (node.parent) near.push(node.parent, ...node.parent.kids);
    this.fitNodes(near, { maxK: 1, ...opts });
  }

  private reveal(id: string): void {
    const node = this.node(id);
    const p = this.positions.get(id);
    const b = boundsOf([node, ...visibleKids(node, this.expanded)], this.positions);
    if (p && b) this.viewport.reveal(b, { x: p.x, y: p.y, width: node.width, side: node.side });
  }

  /* ---------- state helpers ---------- */

  private node(id: string): TopicNode {
    const n = this.tree.byId.get(id);
    if (!n) throw new Error(`Unknown topic "${id}"`);
    return n;
  }

  private expansionFor(level: Level): Set<string> {
    const set = new Set([this.tree.root.id]);
    for (const n of this.tree.order) if (n.kids.length && (level >= 4 || n.depth < level)) set.add(n.id);
    return set;
  }

  /** Expands every ancestor (so the node is visible) and the node itself. */
  private expandPathTo(id: string): void {
    const node = this.node(id);
    for (let a = node.parent; a; a = a.parent) this.expanded.add(a.id);
    if (node.kids.length) this.expanded.add(id);
  }

  private setLevelPressed(level: Level): void {
    document.querySelectorAll<HTMLButtonElement>('#levels button').forEach((b) => {
      b.setAttribute('aria-pressed', String(Number(b.dataset.level) === level));
    });
  }

  private setFocusedDomain(id: string | null): void {
    this.focusedDomain = id;
    document.querySelectorAll<HTMLButtonElement>('#domains .chip').forEach((c) => {
      c.setAttribute('aria-pressed', String(c.dataset.domain === id));
    });
  }

  private idFromHash(): string | null {
    const id = decodeURIComponent(location.hash.slice(1));
    return this.tree.byId.has(id) ? id : null;
  }

  private setHash(id: string): void {
    if (this.idFromHash() !== id) location.hash = id; // adds a history entry, so Back returns to the previous topic
  }

  /* ---------- wiring ---------- */

  private renderDomainChips(): void {
    const nav = el('domains');
    for (const d of this.tree.root.kids) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.dataset.domain = d.id;
      chip.setAttribute('aria-pressed', 'false');
      chip.style.setProperty('--c', `var(${d.color})`);
      chip.innerHTML = '<i></i>';
      chip.append(d.title);
      chip.addEventListener('click', () => this.focusDomain(d.id));
      nav.append(chip);
    }
  }

  private onTap(target: Element): void {
    const g = target.closest<SVGGElement>('.node');
    const id = g?.dataset.id;
    if (!id) return;
    if (target.closest('.knob')) this.toggle(id);
    else this.activate(id);
  }

  private bindControls(): void {
    // Any element with data-go (panel links, crumbs, related chips, prev/next) opens that topic.
    document.addEventListener('click', (e) => {
      const go = (e.target as Element).closest<HTMLElement>('[data-go]');
      if (!go || (go as HTMLButtonElement).disabled || !go.dataset.go) return;
      this.setLevelPressed(0);
      this.select(go.dataset.go);
    });

    this.svg.addEventListener('keydown', (e) => {
      const g = (e.target as Element).closest<SVGGElement>('.node');
      if (g?.dataset.id && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.activate(g.dataset.id);
      }
    });

    document.querySelectorAll<HTMLButtonElement>('#levels button').forEach((b) => {
      b.addEventListener('click', () => this.setLevel(Number(b.dataset.level) as Level));
    });
    el('fit').addEventListener('click', () => this.fitAll());
    el('zoomIn').addEventListener('click', () => this.viewport.zoomBy(1.25));
    el('zoomOut').addEventListener('click', () => this.viewport.zoomBy(0.8));

    document.addEventListener('keydown', (e) => {
      const typing = document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement;
      if (e.key === '/' && !typing) {
        e.preventDefault();
        this.search?.focus();
      } else if (e.key === 'Escape' && !typing && this.panel.isOpen) {
        this.panel.close();
      }
    });

    window.addEventListener('hashchange', () => {
      const id = this.idFromHash();
      if (id && id !== this.selected) this.select(id);
    });

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => this.selected && this.reveal(this.selected), 150);
    });
  }
}
