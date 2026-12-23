/**
 * Lets `panel` be dragged by `handle`. The panel keeps its CSS position as the
 * default; dragging only adds a `translate` offset, so `reset()` puts it back.
 * Buttons inside the handle (breadcrumbs, close) keep working as clicks.
 */
export function makeDraggable(panel: HTMLElement, handle: HTMLElement, enabled: () => boolean): { reset(): void } {
  let dx = 0;
  let dy = 0;

  const apply = () => {
    panel.style.translate = dx || dy ? `${dx}px ${dy}px` : '';
  };
  const reset = () => {
    dx = dy = 0;
    apply();
  };

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !enabled() || (e.target as Element).closest('button, a, input')) return;
    e.preventDefault();
    const area = (panel.offsetParent ?? document.body).getBoundingClientRect();
    const rect = panel.getBoundingClientRect();
    // The panel's rect at its default spot, without the current offset.
    const base = { left: rect.left - dx, right: rect.right - dx, top: rect.top - dy };
    const startX = e.clientX - dx;
    const startY = e.clientY - dy;
    // Keep at least this much of the panel (and all of its header) on screen.
    const keep = 120;
    const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

    handle.setPointerCapture(e.pointerId);
    panel.classList.add('dragging');
    const move = (ev: PointerEvent) => {
      dx = clamp(ev.clientX - startX, area.left - base.right + keep, area.right - base.left - keep);
      dy = clamp(ev.clientY - startY, area.top - base.top, area.bottom - base.top - handle.offsetHeight - 8);
      apply();
    };
    const end = () => {
      panel.classList.remove('dragging');
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  });

  handle.addEventListener('dblclick', (e) => {
    if (!(e.target as Element).closest('button')) reset();
  });

  return { reset };
}
