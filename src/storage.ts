import type { TopicNode } from './types';

/** Topics the reader marked as understood, kept in localStorage when it's available. */
export class LearnedStore {
  private readonly ids = new Set<string>();

  constructor(private readonly key: string) {
    try {
      const raw = localStorage.getItem(key);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) parsed.forEach((id) => typeof id === 'string' && this.ids.add(id));
    } catch {
      // Storage blocked or corrupt: start empty, the map still works.
    }
  }

  has(id: string): boolean {
    return this.ids.has(id);
  }

  set(id: string, learned: boolean): void {
    if (learned) this.ids.add(id);
    else this.ids.delete(id);
    try {
      localStorage.setItem(this.key, JSON.stringify([...this.ids]));
    } catch {
      // Ignore: progress just won't survive a reload.
    }
  }

  count(nodes: readonly TopicNode[]): number {
    return nodes.reduce((n, node) => n + (this.ids.has(node.id) ? 1 : 0), 0);
  }
}
