import type { Priority } from './types';

export interface DomainStyle {
  /** CSS custom property defined in styles.css. */
  color: string;
  /** 1 = right of the root, -1 = left. */
  side: 1 | -1;
}

/** Colour and side per domain id (the slug of the `##` heading). */
export const DOMAIN_STYLES: Record<string, DomainStyle> = {
  ai: { color: '--fe', side: 1 },
  data: { color: '--data', side: 1 },
  'web-development': { color: '--be', side: -1 },
  'mobile-development': { color: '--mob', side: 1 },
  'cloud-and-devops': { color: '--fnd', side: -1 },
};

/** Used for domains you add that aren't listed above. */
const EXTRA_COLORS = ['--x1', '--x2', '--x3'];

export function domainStyle(id: string, index: number): DomainStyle {
  return (
    DOMAIN_STYLES[id] ?? {
      color: EXTRA_COLORS[index % EXTRA_COLORS.length],
      side: index % 2 === 0 ? 1 : -1,
    }
  );
}

export const PRIORITY_LABEL: Record<Priority, string> = {
  1: 'Core',
  2: 'Important',
  3: 'Deep dive',
};

export interface NodeMetrics {
  height: number;
  padX: number;
  /** Whether the pill shows a priority dot before the label. */
  dot: boolean;
}

/** Pill metrics per depth; index 3 applies to every deeper level. Fonts live in styles.css. */
const NODE_METRICS: readonly NodeMetrics[] = [
  { height: 54, padX: 26, dot: false },
  { height: 40, padX: 18, dot: false },
  { height: 32, padX: 13, dot: true },
  { height: 28, padX: 11, dot: true },
];
export const metricsFor = (depth: number): NodeMetrics => NODE_METRICS[Math.min(depth, 3)];

const SIBLING_GAP: readonly number[] = [0, 0, 10, 7, 6];

export const LAYOUT = {
  /** Space reserved for the priority dot inside a pill. */
  dotSpace: 14,
  /** Horizontal gap between a parent's edge and its children's edge. */
  hGap: 54,
  /** Horizontal gap between the root and the domains. */
  rootGap: 72,
  /** Distance from a pill's edge to the centre of its expand/collapse knob. */
  knobOffset: 13,
  knobRadius: 10,
  /** Vertical gap between domains stacked on the same side. */
  domainGap: 30,
  /** Vertical gap between siblings at a given depth. */
  siblingGap: (depth: number): number => SIBLING_GAP[Math.min(depth, 4)],
};

/** Faces to wait for before measuring labels, so pill widths match the real font. */
export const FONT_FACES = ['700 27px Kalam', '700 19px Kalam', '600 14px "IBM Plex Sans"', '500 13px "IBM Plex Sans"'];

/**
 * Layout queries; keep them in step with the matching @media rules in styles.css.
 * Phones in portrait get the panel as a bottom sheet; everything else docks it on the right.
 */
export const SHEET_QUERY = '(max-width: 860px) and (orientation: portrait)';
/** The panel can be moved and resized only with a precise pointer (mouse or trackpad), not on touch devices. */
export const DRAG_QUERY = '(hover: hover) and (pointer: fine)';

export const STORAGE_KEY = 'eng-mindmap.learned.v1';
export const HIGHLIGHT_STORAGE_KEY = 'eng-mindmap.highlights.v1';
export const NODE_ANIMATION_MS = 420;
export const VIEW_ANIMATION_MS = 460;
export const ZOOM = { min: 0.2, max: 2.6 };
