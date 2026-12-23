export type Priority = 1 | 2 | 3;
export type Side = -1 | 0 | 1;

export interface CodeSample {
  /** Language label shown above the snippet (also picks the highlighter). */
  l: string;
  src: string;
}

/**
 * One topic as produced by the content parser. Kept compact because the whole
 * array is serialised into the bundle.
 */
export interface TopicRecord {
  id: string;
  /** Parent id, or null for the root. */
  pa: string | null;
  /** Depth: 0 = root, 1 = domain, 2 = area, 3+ = topics. */
  d: number;
  /** Title. */
  t: string;
  /** Summary paragraph. */
  s: string;
  /** Priority: 1 core, 2 important, 3 deep dive. */
  p?: Priority;
  /** Key ideas. */
  k?: string[];
  /** Self-check questions. */
  q?: string[];
  /** Answers aligned with `q`; '' where a question has none. */
  a?: string[];
  /** Related topic ids. */
  r?: string[];
  /** Code samples, at most one per language; several are shown as tabs. */
  code?: CodeSample[];
  /** Table rows; the first row is the header. */
  tb?: string[][];
}

/** A self-check question and its optional answer. */
export interface Question {
  text: string;
  answer?: string;
}

/** A topic linked into the runtime tree. */
export interface TopicNode {
  id: string;
  depth: number;
  title: string;
  summary: string;
  priority?: Priority;
  keys: string[];
  questions: Question[];
  related: string[];
  /** Code samples, at most one per language; several are shown as tabs. */
  code: CodeSample[];
  /** Table rows; the first row is the header. */
  table?: string[][];
  parent: TopicNode | null;
  kids: TopicNode[];
  /** The depth-1 ancestor (or the node itself for domains); null for the root. */
  domain: TopicNode | null;
  /** Which side of the root the node is drawn on. */
  side: Side;
  /** CSS custom property name holding the domain colour, e.g. `--be`. */
  color: string;
  descendantCount: number;
  /** A course that appears in more than one learning path. */
  shared: boolean;
  /** Pill size in map units, measured from the rendered font. */
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface Bounds {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Pan/zoom transform: screen = map * k + t. */
export interface View {
  k: number;
  tx: number;
  ty: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
