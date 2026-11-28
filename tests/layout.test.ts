import { describe, expect, it } from 'vitest';
import { LAYOUT } from '../src/config';
import { boundsOf, computeLayout } from '../src/layout';
import { buildTree } from '../src/tree';
import type { TopicRecord } from '../src/types';

const rec = (id: string, pa: string | null, d: number): TopicRecord => ({ id, pa, d, t: id, s: `${id} summary` });

function sampleTree() {
  const records: TopicRecord[] = [
    rec('overview', null, 0),
    rec('backend', 'overview', 1),
    rec('be-a', 'backend', 2),
    rec('be-b', 'backend', 2),
    rec('be-b-1', 'be-b', 3),
    rec('mobile', 'overview', 1),
    rec('mob-a', 'mobile', 2),
  ];
  const tree = buildTree(records);
  // Give nodes deterministic sizes instead of measuring text.
  tree.order.forEach((n, i) => {
    n.width = 80 + i * 10;
    n.height = n.depth < 2 ? 40 : 30;
  });
  return tree;
}

describe('buildTree', () => {
  it('links parents, domains, sides and descendant counts', () => {
    const tree = sampleTree();
    const b1 = tree.byId.get('be-b-1')!;
    expect(b1.parent?.id).toBe('be-b');
    expect(b1.domain?.id).toBe('backend');
    expect(b1.side).toBe(1);
    expect(tree.byId.get('mob-a')!.side).toBe(-1);
    expect(tree.byId.get('backend')!.descendantCount).toBe(3);
    expect(tree.root.descendantCount).toBe(6);
  });
});

describe('computeLayout', () => {
  it('only places visible nodes', () => {
    const tree = sampleTree();
    const pos = computeLayout(tree.root, new Set(['overview']));
    expect([...pos.keys()].sort()).toEqual(['backend', 'mobile', 'overview']);
  });

  it('grows each domain outward on its own side', () => {
    const tree = sampleTree();
    const pos = computeLayout(tree.root, new Set(['overview', 'backend', 'mobile', 'be-b']));
    expect(pos.get('backend')!.x).toBeGreaterThan(0);
    expect(pos.get('be-a')!.x).toBeGreaterThan(pos.get('backend')!.x);
    expect(pos.get('be-b-1')!.x).toBeGreaterThan(pos.get('be-b')!.x);
    expect(pos.get('mobile')!.x).toBeLessThan(0);
    expect(pos.get('mob-a')!.x).toBeLessThan(pos.get('mobile')!.x);
  });

  it('aligns sibling edges and leaves the configured gap from the parent', () => {
    const tree = sampleTree();
    const pos = computeLayout(tree.root, new Set(['overview', 'backend']));
    const backend = tree.byId.get('backend')!;
    const parentRight = pos.get('backend')!.x + backend.width / 2;
    for (const kid of backend.kids) {
      const left = pos.get(kid.id)!.x - kid.width / 2;
      expect(left - parentRight).toBeCloseTo(LAYOUT.hGap);
    }
  });

  it('never overlaps siblings vertically', () => {
    const tree = sampleTree();
    const pos = computeLayout(tree.root, new Set(['overview', 'backend', 'be-b']));
    const [a, b] = tree.byId.get('backend')!.kids;
    const aBottom = pos.get(a.id)!.y + a.height / 2;
    const bTop = pos.get(b.id)!.y - b.height / 2;
    expect(bTop).toBeGreaterThanOrEqual(aBottom);
  });

  it('reports bounds that include knobs on the outer edge', () => {
    const tree = sampleTree();
    const pos = computeLayout(tree.root, new Set(['overview']));
    const backend = tree.byId.get('backend')!;
    const b = boundsOf([backend], pos)!;
    expect(b.x2 - b.x1).toBeCloseTo(backend.width + LAYOUT.knobOffset + LAYOUT.knobRadius);
  });
});
