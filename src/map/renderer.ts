import { LAYOUT, NODE_ANIMATION_MS, metricsFor } from '../config';
import { hasKnob, type Positions } from '../layout';
import type { Point, TopicNode } from '../types';

const SVG_NS = 'http://www.w3.org/2000/svg';

export function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  parent?: Element,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, String(value));
  parent?.appendChild(el);
  return el;
}

/** What the renderer needs to know to style nodes. */
export interface Decorations {
  selected: string | null;
  expanded: ReadonlySet<string>;
  isLearned(id: string): boolean;
}

interface NodeEl {
  node: TopicNode;
  g: SVGGElement;
  link: SVGPathElement | null;
  knobLabel: SVGTextElement | null;
  cur: Point;
  from: Point;
  to: Point;
  opacity: number;
  fromOpacity: number;
  toOpacity: number;
  exiting: boolean;
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const fmt = (n: number) => n.toFixed(1);

/**
 * Keyed SVG renderer. Each render diffs visible nodes against existing elements:
 * new nodes grow out of their parent, hidden ones shrink back into their nearest
 * visible ancestor, and everything tweens to its new position.
 */
export class MapRenderer {
  private readonly els = new Map<string, NodeEl>();
  private raf = 0;

  constructor(
    private readonly nodesLayer: SVGGElement,
    private readonly linksLayer: SVGGElement,
    private readonly lookup: (id: string) => TopicNode | undefined,
    private readonly reducedMotion: () => boolean,
  ) {}

  /** Measures labels with real SVG text so pill widths match whichever font actually rendered. */
  measure(nodes: readonly TopicNode[]): void {
    const scratch = svgEl('g', { opacity: 0, 'aria-hidden': 'true' }, this.nodesLayer);
    const labels = nodes.map((node) => {
      const g = svgEl('g', { class: `node d${Math.min(node.depth, 3)}` }, scratch);
      const text = svgEl('text', {}, g);
      text.textContent = node.title;
      return { node, text };
    });
    for (const { node, text } of labels) {
      const m = metricsFor(node.depth);
      node.height = m.height;
      node.width = Math.ceil(text.getComputedTextLength() + m.padX * 2 + (m.dot ? LAYOUT.dotSpace : 0));
    }
    scratch.remove();
  }

  render(positions: Positions, deco: Decorations, instant = false): void {
    for (const [id, to] of positions) {
      let el = this.els.get(id);
      if (!el) {
        const node = this.lookup(id);
        if (!node) continue;
        const parentEl = node.parent ? this.els.get(node.parent.id) : undefined;
        const start = parentEl ? { ...parentEl.cur } : { ...to };
        el = this.create(node, start);
        this.els.set(id, el);
      }
      Object.assign(el, { from: { ...el.cur }, to, fromOpacity: el.opacity, toOpacity: 1, exiting: false });
      el.g.style.pointerEvents = '';
    }
    for (const [id, el] of this.els) {
      if (positions.has(id)) continue;
      let anchor = el.node.parent;
      while (anchor && !positions.has(anchor.id)) anchor = anchor.parent;
      const to = anchor ? positions.get(anchor.id)! : el.cur;
      Object.assign(el, { from: { ...el.cur }, to, fromOpacity: el.opacity, toOpacity: 0, exiting: true });
      el.g.style.pointerEvents = 'none';
    }
    this.decorate(deco);
    this.animate(instant || this.reducedMotion() ? 0 : NODE_ANIMATION_MS);
  }

  /** Updates classes (selected, open, learned, highlighted path) without moving anything. */
  decorate(deco: Decorations): void {
    const chain = new Set<string>();
    for (let n = deco.selected ? this.els.get(deco.selected)?.node : undefined; n; n = n.parent ?? undefined) chain.add(n.id);
    for (const [id, el] of this.els) {
      const open = deco.expanded.has(id) && el.node.kids.length > 0;
      el.g.classList.toggle('open', open);
      el.g.classList.toggle('sel', id === deco.selected);
      el.g.classList.toggle('learned', deco.isLearned(id));
      if (el.node.kids.length) el.g.setAttribute('aria-expanded', String(open));
      if (el.knobLabel) el.knobLabel.textContent = open ? '−' : String(el.node.kids.length);
      el.link?.classList.toggle('on', chain.has(id));
    }
  }

  /** Briefly pulses a node's halo, e.g. after jumping to a search result. */
  flash(id: string): void {
    const el = this.els.get(id);
    if (!el) return;
    el.g.classList.remove('hit');
    void el.g.getBoundingClientRect(); // restart the CSS animation
    el.g.classList.add('hit');
    window.setTimeout(() => el.g.classList.remove('hit'), 3400);
  }

  private create(node: TopicNode, start: Point): NodeEl {
    const depthClass = Math.min(node.depth, 3);
    const m = metricsFor(node.depth);
    const { width: w, height: h } = node;
    const g = svgEl('g', {
      class: `node d${depthClass}${node.priority ? ` p${node.priority}` : ''}${node.shared ? ' shared' : ''}`,
      'data-id': node.id,
      tabindex: 0,
      role: 'button',
      'aria-label': node.title + (node.kids.length ? `, ${node.kids.length} subtopics` : ''),
    });
    g.style.setProperty('--c', `var(${node.color})`);
    svgEl('rect', { class: 'halo', x: -w / 2 - 5, y: -h / 2 - 5, width: w + 10, height: h + 10, rx: (h + 10) / 2 }, g);
    svgEl('rect', { class: 'pill', x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2 }, g);

    let textX = 0;
    let anchor = 'middle';
    if (m.dot) {
      const cx = -w / 2 + m.padX + 3.5;
      svgEl('circle', { class: 'pdot', cx, cy: 0, r: node.priority === 3 ? 2.7 : 3.6 }, g);
      svgEl('path', { class: 'check', d: `M${cx - 4} 0.4l2.8 2.8 5.2-5.6` }, g);
      textX = -w / 2 + m.padX + LAYOUT.dotSpace;
      anchor = 'start';
    }
    const label = svgEl('text', { x: textX, y: 0, dy: depthClass < 2 ? '0.33em' : '0.35em', 'text-anchor': anchor }, g);
    label.textContent = node.title;

    let knobLabel: SVGTextElement | null = null;
    if (hasKnob(node)) {
      const knob = svgEl('g', { class: 'knob', transform: `translate(${node.side * (w / 2 + LAYOUT.knobOffset)},0)` }, g);
      svgEl('circle', { r: node.kids.length > 9 ? LAYOUT.knobRadius : LAYOUT.knobRadius - 1 }, knob);
      knobLabel = svgEl('text', { dy: '0.35em' }, knob);
    }
    this.nodesLayer.appendChild(g);

    let link: SVGPathElement | null = null;
    if (node.parent) {
      link = svgEl('path', { class: `link l${depthClass}` }, this.linksLayer);
      link.style.setProperty('--c', `var(${node.color})`);
    }
    return { node, g, link, knobLabel, cur: start, from: start, to: start, opacity: 0, fromOpacity: 0, toOpacity: 1, exiting: false };
  }

  private animate(duration: number): void {
    cancelAnimationFrame(this.raf);
    const t0 = performance.now();
    const step = (now: number) => {
      const t = duration ? Math.min(1, (now - t0) / duration) : 1;
      const k = ease(t);
      for (const el of this.els.values()) {
        el.cur = { x: el.from.x + (el.to.x - el.from.x) * k, y: el.from.y + (el.to.y - el.from.y) * k };
        el.opacity = el.fromOpacity + (el.toOpacity - el.fromOpacity) * k;
      }
      this.draw();
      if (t < 1) {
        this.raf = requestAnimationFrame(step);
        return;
      }
      for (const [id, el] of [...this.els]) {
        if (!el.exiting) continue;
        el.g.remove();
        el.link?.remove();
        this.els.delete(id);
      }
    };
    if (duration) this.raf = requestAnimationFrame(step);
    else step(t0);
  }

  private draw(): void {
    for (const el of this.els.values()) {
      el.g.setAttribute('transform', `translate(${fmt(el.cur.x)},${fmt(el.cur.y)})`);
      el.g.style.opacity = el.opacity.toFixed(3);
      const parent = el.node.parent;
      const parentEl = parent ? this.els.get(parent.id) : undefined;
      if (!el.link || !parent || !parentEl) continue;
      const side = el.node.side;
      const sx = parentEl.cur.x + side * (parent.width / 2 + (parent.parent ? LAYOUT.knobOffset : 0));
      const sy = parentEl.cur.y;
      const ex = el.cur.x - side * (el.node.width / 2);
      const ey = el.cur.y;
      const mx = (sx + ex) / 2;
      el.link.setAttribute('d', `M${fmt(sx)},${fmt(sy)}C${fmt(mx)},${fmt(sy)} ${fmt(mx)},${fmt(ey)} ${fmt(ex)},${fmt(ey)}`);
      el.link.style.opacity = el.opacity.toFixed(3);
    }
  }
}
