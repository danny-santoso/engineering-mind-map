type Edge = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';
const EDGES: readonly Edge[] = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Smallest size the panel can be resized to. */
const MIN = { width: 320, height: 240 };

/**
 * Lets `panel` be moved by dragging `handle` and resized by dragging its edges
 * and corners. The panel keeps its CSS position and size as the default; once
 * moved or resized it gets an explicit inline box, and `reset()` removes it.
 * The panel always stays fully inside its area: it can't be moved or resized
 * off screen, and it is pulled back in if the window shrinks.
 * Buttons inside the handle (breadcrumbs, close) keep working as clicks.
 */
export function makeDraggable(panel: HTMLElement, handle: HTMLElement, enabled: () => boolean): { reset(): void } {
  let box: Box | null = null;

  const area = () => (panel.offsetParent ?? document.body).getBoundingClientRect();
  const apply = () => {
    const s = panel.style;
    if (!box) {
      s.left = s.top = s.right = s.bottom = s.width = s.height = '';
      return;
    }
    s.right = s.bottom = 'auto';
    s.left = `${box.left}px`;
    s.top = `${box.top}px`;
    s.width = `${box.width}px`;
    s.height = `${box.height}px`;
  };
  const reset = () => {
    box = null;
    apply();
  };
  /** The panel's current box, relative to the area it's positioned in. */
  const current = (): Box => {
    const r = panel.getBoundingClientRect();
    const a = area();
    return { left: r.left - a.left, top: r.top - a.top, width: r.width, height: r.height };
  };

  /** Runs `onMove(dx, dy)` while the pointer is dragged from `e`. */
  const track = (e: PointerEvent, target: HTMLElement, onMove: (dx: number, dy: number) => void) => {
    e.preventDefault();
    target.setPointerCapture(e.pointerId);
    panel.classList.add('dragging');
    const move = (ev: PointerEvent) => {
      onMove(ev.clientX - e.clientX, ev.clientY - e.clientY);
      apply();
    };
    const end = () => {
      panel.classList.remove('dragging');
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerup', end);
      target.removeEventListener('pointercancel', end);
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', end);
    target.addEventListener('pointercancel', end);
  };

  const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max));

  // Move by the header.
  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !enabled() || (e.target as Element).closest('button, a, input')) return;
    const start = current();
    const a = area();
    track(e, handle, (dx, dy) => {
      box = {
        ...start,
        left: clamp(start.left + dx, 0, a.width - start.width),
        top: clamp(start.top + dy, 0, a.height - start.height),
      };
    });
  });

  // Resize by the edges and corners.
  for (const edge of EDGES) {
    const grip = document.createElement('div');
    grip.className = `grip grip-${edge}`;
    grip.setAttribute('aria-hidden', 'true');
    panel.append(grip);
    grip.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !enabled()) return;
      const start = current();
      const a = area();
      const right = start.left + start.width;
      const bottom = start.top + start.height;
      track(e, grip, (dx, dy) => {
        const b = { ...start };
        if (edge.includes('e')) b.width = clamp(start.width + dx, MIN.width, a.width - start.left);
        if (edge.includes('s')) b.height = clamp(start.height + dy, MIN.height, a.height - start.top);
        if (edge.includes('w')) {
          b.left = clamp(start.left + dx, 0, right - MIN.width);
          b.width = right - b.left;
        }
        if (edge.includes('n')) {
          b.top = clamp(start.top + dy, 0, bottom - MIN.height);
          b.height = bottom - b.top;
        }
        box = b;
      });
    });
  }

  handle.addEventListener('dblclick', (e) => {
    if (!(e.target as Element).closest('button')) reset();
  });
  window.addEventListener('resize', () => {
    if (!box) return;
    // The phone layout is a docked bottom sheet: drop any custom box when switching to it.
    if (!enabled()) return reset();
    // Otherwise shrink and pull the panel back so none of it is off screen.
    const a = area();
    const width = Math.min(box.width, a.width);
    const height = Math.min(box.height, a.height);
    box = { width, height, left: clamp(box.left, 0, a.width - width), top: clamp(box.top, 0, a.height - height) };
    apply();
  });

  return { reset };
}
