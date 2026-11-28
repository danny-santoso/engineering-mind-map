import { LAYOUT } from './config';
import type { Bounds, Point, TopicNode } from './types';

export type Positions = Map<string, Point>;

export const visibleKids = (node: TopicNode, expanded: ReadonlySet<string>): TopicNode[] =>
  expanded.has(node.id) ? node.kids : [];

/** Nodes with children (other than the root) draw an expand/collapse knob on their outer edge. */
export const hasKnob = (node: TopicNode): boolean => node.kids.length > 0 && node.parent !== null;

/**
 * Two-sided horizontal tree: domains sit left or right of the root, and each
 * subtree grows outward. Siblings share a left (or right) edge and are stacked
 * so every subtree gets exactly the vertical space it needs.
 */
export function computeLayout(root: TopicNode, expanded: ReadonlySet<string>): Positions {
  const positions: Positions = new Map();
  const heights = new Map<string, number>();

  const subtreeHeight = (n: TopicNode): number => {
    const cached = heights.get(n.id);
    if (cached !== undefined) return cached;
    const kids = visibleKids(n, expanded);
    let h = n.height;
    if (kids.length) {
      const gap = LAYOUT.siblingGap(kids[0].depth);
      h = Math.max(n.height, kids.reduce((sum, c) => sum + subtreeHeight(c), 0) + gap * (kids.length - 1));
    }
    heights.set(n.id, h);
    return h;
  };

  const place = (n: TopicNode, x: number, y: number) => {
    positions.set(n.id, { x, y });
    const kids = visibleKids(n, expanded);
    if (!kids.length) return;
    const gap = LAYOUT.siblingGap(kids[0].depth);
    const total = kids.reduce((sum, c) => sum + subtreeHeight(c), 0) + gap * (kids.length - 1);
    let top = y - total / 2;
    for (const kid of kids) {
      const h = subtreeHeight(kid);
      place(kid, x + n.side * (n.width / 2 + LAYOUT.hGap + kid.width / 2), top + h / 2);
      top += h + gap;
    }
  };

  positions.set(root.id, { x: 0, y: 0 });
  for (const side of [1, -1] as const) {
    const domains = visibleKids(root, expanded).filter((d) => d.side === side);
    if (!domains.length) continue;
    const total = domains.reduce((sum, d) => sum + subtreeHeight(d), 0) + LAYOUT.domainGap * (domains.length - 1);
    let top = -total / 2;
    for (const domain of domains) {
      const h = subtreeHeight(domain);
      place(domain, side * (root.width / 2 + LAYOUT.rootGap + domain.width / 2), top + h / 2);
      top += h + LAYOUT.domainGap;
    }
  }
  return positions;
}

/** Bounding box of the given nodes, including their knobs. */
export function boundsOf(nodes: Iterable<TopicNode>, positions: Positions): Bounds | null {
  let x1 = Infinity;
  let y1 = Infinity;
  let x2 = -Infinity;
  let y2 = -Infinity;
  for (const n of nodes) {
    const p = positions.get(n.id);
    if (!p) continue;
    const knob = hasKnob(n) ? LAYOUT.knobOffset + LAYOUT.knobRadius : 0;
    x1 = Math.min(x1, p.x - n.width / 2 - (n.side < 0 ? knob : 0));
    x2 = Math.max(x2, p.x + n.width / 2 + (n.side > 0 ? knob : 0));
    y1 = Math.min(y1, p.y - n.height / 2);
    y2 = Math.max(y2, p.y + n.height / 2);
  }
  return Number.isFinite(x1) ? { x1, y1, x2, y2 } : null;
}
