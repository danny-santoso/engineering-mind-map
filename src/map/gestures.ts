import { ZOOM } from '../config';
import type { Viewport } from './viewport';

export interface GestureHandlers {
  /** A press that didn't turn into a drag. `target` is the element originally pressed. */
  onTap(target: Element): void;
  onBackgroundDoubleClick(): void;
}

const DRAG_THRESHOLD = 5;

/**
 * Mouse, trackpad and touch: drag to pan, pinch or Ctrl/⌘ + wheel to zoom,
 * plain wheel/two-finger scroll to pan, tap to activate.
 */
export function bindGestures(svg: SVGSVGElement, viewport: Viewport, handlers: GestureHandlers): void {
  const pointers = new Map<number, { x: number; y: number }>();
  let drag: { x0: number; y0: number; tx: number; ty: number; moved: boolean; target: Element | null } | null = null;
  let pinch: { distance: number; k: number } | null = null;

  const startDrag = (x: number, y: number, target: Element | null, moved: boolean) => {
    drag = { x0: x, y0: y, tx: viewport.view.tx, ty: viewport.view.ty, moved, target };
  };

  svg.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try {
      svg.setPointerCapture(e.pointerId);
    } catch {
      /* capture is best-effort */
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    viewport.stop();
    if (pointers.size === 1) {
      startDrag(e.clientX, e.clientY, e.target as Element, false);
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), k: viewport.view.k };
      if (drag) drag.moved = true;
    }
  });

  svg.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const target = Math.max(ZOOM.min, Math.min(ZOOM.max, pinch.k * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.distance)));
      viewport.zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, target / viewport.view.k);
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x0;
    const dy = e.clientY - drag.y0;
    if (!drag.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
      drag.moved = true;
      svg.classList.add('panning');
    }
    if (drag.moved) viewport.set({ k: viewport.view.k, tx: drag.tx + dx, ty: drag.ty + dy });
  });

  const end = (e: PointerEvent) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 1) {
      // One finger lifted from a pinch: continue panning with the other.
      const [p] = [...pointers.values()];
      startDrag(p.x, p.y, null, true);
    }
    if (pointers.size === 0) {
      const tap = drag && !drag.moved && e.type === 'pointerup' ? drag.target : null;
      drag = null;
      svg.classList.remove('panning');
      if (tap) handlers.onTap(tap);
    }
  };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);

  svg.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        viewport.zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0085));
      } else {
        const scale = e.deltaMode === 1 ? 16 : 1; // lines vs pixels
        viewport.panBy(-e.deltaX * scale, -e.deltaY * scale);
      }
    },
    { passive: false },
  );

  svg.addEventListener('dblclick', (e) => {
    if (!(e.target as Element).closest('.node')) handlers.onBackgroundDoubleClick();
  });
}
