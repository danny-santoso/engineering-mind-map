import { domainStyle } from './config';
import type { TopicNode, TopicRecord } from './types';

export interface Tree {
  root: TopicNode;
  byId: Map<string, TopicNode>;
  /** Depth-first order, parents before children. */
  order: TopicNode[];
}

export function buildTree(records: readonly TopicRecord[]): Tree {
  const byId = new Map<string, TopicNode>();
  const order: TopicNode[] = [];

  for (const r of records) {
    const node: TopicNode = {
      id: r.id,
      depth: r.d,
      title: r.t,
      summary: r.s,
      priority: r.p,
      keys: r.k ?? [],
      questions: (r.q ?? []).map((text, i) => ({ text, answer: r.a?.[i] || undefined })),
      related: r.r ?? [],
      code: r.code ?? [],
      table: r.tb,
      parent: null,
      kids: [],
      domain: null,
      side: 0,
      color: '--ink',
      descendantCount: 0,
      shared: false,
      width: 0,
      height: 0,
    };
    byId.set(node.id, node);
    order.push(node);
  }

  let root: TopicNode | null = null;
  for (const r of records) {
    const node = byId.get(r.id)!;
    if (r.pa === null) {
      if (root) throw new Error('More than one root topic');
      root = node;
      continue;
    }
    const parent = byId.get(r.pa);
    if (!parent) throw new Error(`"${r.t}" points at a missing parent "${r.pa}"`);
    node.parent = parent;
    parent.kids.push(node);
  }
  if (!root) throw new Error('No root topic found');

  root.kids.forEach((domain, index) => {
    const style = domainStyle(domain.id, index);
    const stamp = (n: TopicNode) => {
      n.domain = domain;
      n.side = style.side;
      n.color = style.color;
      n.kids.forEach(stamp);
    };
    stamp(domain);
  });

  const courseTitles = new Map<string, number>();
  for (const n of order) if (n.depth === 3) courseTitles.set(n.title, (courseTitles.get(n.title) ?? 0) + 1);
  for (const n of order) if (n.depth === 3) n.shared = courseTitles.get(n.title)! > 1;

  const count = (n: TopicNode): number => (n.descendantCount = n.kids.reduce((sum, c) => sum + 1 + count(c), 0));
  count(root);

  return { root, byId, order };
}

/** Ancestors from the root down to (not including) the node. */
export function ancestors(node: TopicNode): TopicNode[] {
  const out: TopicNode[] = [];
  for (let a = node.parent; a; a = a.parent) out.unshift(a);
  return out;
}

export function descendants(node: TopicNode, out: TopicNode[] = []): TopicNode[] {
  for (const kid of node.kids) {
    out.push(kid);
    descendants(kid, out);
  }
  return out;
}
