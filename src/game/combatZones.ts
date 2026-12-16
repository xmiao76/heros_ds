import { BOSS } from './constants';

/**
 * Ground-plane danger zones for Lü Bu's moves. These are the single source of
 * truth for both damage resolution and the drawn warnings: every point that
 * can be damaged lies inside the warning shape (or on its boundary), so the
 * telegraph never suggests that a reachable spot is safe.
 */
export interface RectZone {
  kind: 'rect';
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export interface EllipseZone {
  kind: 'ellipse';
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

export type DangerZone = RectZone | EllipseZone;

function rectBetween(ax: number, bx: number, ay: number, by: number): RectZone {
  return {
    kind: 'rect',
    x0: Math.min(ax, bx),
    x1: Math.max(ax, bx),
    y0: Math.min(ay, by),
    y1: Math.max(ay, by),
  };
}

/** Broad Swing: forward reach and lateral sweep from the boss's locked facing. */
export function broadSwingZone(bossX: number, bossY: number, facing: number): RectZone {
  const spec = BOSS.broadSwing;
  const near = bossX + facing * -10;
  const far = bossX + facing * spec.range;
  return rectBetween(near, far, bossY - spec.depth, bossY + spec.depth);
}

/** Grab: close-range reach in front of the boss, including the lateral edge. */
export function grabZone(bossX: number, bossY: number, facing: number): RectZone {
  const spec = BOSS.grab;
  const near = bossX + facing * -4;
  const far = bossX + facing * spec.range;
  return rectBetween(near, far, bossY - spec.depth, bossY + spec.depth);
}

/**
 * Rolling Rush: the complete lane the locked charge can damage. It spans from
 * a little behind the start position to max travel plus the forward hit reach,
 * and is fixed at wind-up so the warning never shrinks while the boss moves.
 */
export function rushZone(startX: number, laneY: number, facing: number): RectZone {
  const spec = BOSS.rush;
  const near = startX + facing * -spec.hitReachBack;
  const far = startX + facing * (spec.maxTravel + spec.hitReachFront);
  return rectBetween(near, far, laneY - spec.depth, laneY + spec.depth);
}

/** Spinning Breakaway: the elliptical spin footprint around the boss. */
export function spinZone(centerX: number, centerY: number): EllipseZone {
  const spec = BOSS.spin;
  return {
    kind: 'ellipse',
    cx: centerX,
    cy: centerY,
    rx: spec.radiusX,
    ry: spec.radiusY,
  };
}

export function pointInZone(zone: DangerZone, x: number, y: number): boolean {
  if (zone.kind === 'rect') {
    return x >= zone.x0 && x <= zone.x1 && y >= zone.y0 && y <= zone.y1;
  }
  const dx = (x - zone.cx) / zone.rx;
  const dy = (y - zone.cy) / zone.ry;
  return dx * dx + dy * dy <= 1;
}

export function pointInRect(zone: RectZone, x: number, y: number): boolean {
  return pointInZone(zone, x, y);
}
