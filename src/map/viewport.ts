import { VIEW_ANIMATION_MS, ZOOM } from '../config';
import type { Bounds, Rect, Side, View } from '../types';

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const GRID = 26;

export interface FitOptions {
  pad?: number;
  maxK?: number;
  instant?: boolean;
}

/** An anchor node for `reveal`: its centre, width and which way its children grow. */
export interface RevealAnchor {
  x: number;
  y: number;
  width: number;
  side: Side;
}

/**
 * Pan/zoom state for the map. `visibleRect` reports the part of the SVG not
 * covered by the detail panel or the bottom controls, so fitting and revealing
 * always target the area the reader can actually see.
 */
export class Viewport {
  view: View = { k: 1, tx: 0, ty: 0 };
  private raf = 0;

  constructor(
    private readonly svg: SVGSVGElement,
    private readonly group: SVGGElement,
    private readonly backdrop: HTMLElement,
    private readonly visibleRect: () => Rect,
    private readonly reducedMotion: () => boolean,
  ) {}

  apply(): void {
    const { k, tx, ty } = this.view;
    this.group.setAttribute('transform', `translate(${tx.toFixed(2)},${ty.toFixed(2)}) scale(${k.toFixed(4)})`);
    // The dot grid moves and scales with the map.
    this.backdrop.style.backgroundSize = `${GRID * k}px ${GRID * k}px`;
    this.backdrop.style.backgroundPosition = `${tx}px ${ty}px`;
  }

  stop(): void {
    cancelAnimationFrame(this.raf);
  }

  set(view: View): void {
    this.stop();
    this.view = { ...view };
    this.apply();
  }

  animateTo(to: View, duration = VIEW_ANIMATION_MS): void {
    this.stop();
    if (this.reducedMotion()) duration = 0;
    const from = { ...this.view };
    const t0 = performance.now();
    const step = (now: number) => {
      const t = duration ? Math.min(1, (now - t0) / duration) : 1;
      const k = ease(t);
      this.view = {
        k: from.k + (to.k - from.k) * k,
        tx: from.tx + (to.tx - from.tx) * k,
        ty: from.ty + (to.ty - from.ty) * k,
      };
      this.apply();
      if (t < 1) this.raf = requestAnimationFrame(step);
    };
    if (duration) this.raf = requestAnimationFrame(step);
    else step(t0);
  }

  panBy(dx: number, dy: number): void {
    this.stop();
    this.view.tx += dx;
    this.view.ty += dy;
    this.apply();
  }

  /** Zooms keeping the map point under (clientX, clientY) fixed. */
  zoomAt(clientX: number, clientY: number, factor: number): void {
    const r = this.svg.getBoundingClientRect();
    this.set(this.zoomed(clientX - r.left, clientY - r.top, factor));
  }

  /** Zooms around the centre of the visible area, animated. */
  zoomBy(factor: number): void {
    const vr = this.visibleRect();
    this.animateTo(this.zoomed(vr.x + vr.w / 2, vr.y + vr.h / 2, factor), 220);
  }

  fit(b: Bounds, opts: FitOptions = {}): void {
    const vr = this.visibleRect();
    const pad = opts.pad ?? 44;
    const k = clamp(Math.min((vr.w - pad * 2) / (b.x2 - b.x1), (vr.h - pad * 2) / (b.y2 - b.y1)), 0.22, opts.maxK ?? 1.1);
    const to = {
      k,
      tx: vr.x + vr.w / 2 - ((b.x1 + b.x2) / 2) * k,
      ty: vr.y + vr.h / 2 - ((b.y1 + b.y2) / 2) * k,
    };
    if (opts.instant) this.set(to);
    else this.animateTo(to);
  }

  /**
   * Pans the minimum distance needed to show `b`. If it can't fit, keeps the
   * anchor node in view on the side its children grow from.
   */
  reveal(b: Bounds, anchor: RevealAnchor): void {
    const vr = this.visibleRect();
    const margin = 36;
    const { k, tx, ty } = this.view;
    const L = b.x1 * k + tx;
    const R = b.x2 * k + tx;
    const T = b.y1 * k + ty;
    const B = b.y2 * k + ty;
    const left = vr.x + margin;
    const right = vr.x + vr.w - margin;
    const top = vr.y + margin;
    const bottom = vr.y + vr.h - margin / 2;

    let dx = 0;
    let dy = 0;
    if (R - L > right - left) {
      const edge = (anchor.side >= 0 ? anchor.x - anchor.width / 2 : anchor.x + anchor.width / 2) * k + tx;
      dx = anchor.side >= 0 ? left - edge : right - edge;
    } else if (L < left) dx = left - L;
    else if (R > right) dx = right - R;

    if (B - T > bottom - top) dy = (top + bottom) / 2 - (anchor.y * k + ty);
    else if (T < top) dy = top - T;
    else if (B > bottom) dy = bottom - B;

    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) this.animateTo({ k, tx: tx + dx, ty: ty + dy });
  }

  private zoomed(px: number, py: number, factor: number): View {
    const v = this.view;
    const k = clamp(v.k * factor, ZOOM.min, ZOOM.max);
    const f = k / v.k;
    return { k, tx: px - (px - v.tx) * f, ty: py - (py - v.ty) * f };
  }
}
