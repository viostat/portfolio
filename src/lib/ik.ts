/*
 * Planar two-link manipulator: forward and inverse kinematics.
 * Coordinates here are mathematical (x right, y up), relative to the base pivot.
 * The drawing converts to SVG coordinates (y down) at the last moment.
 */

export interface Arm {
  l1: number;
  l2: number;
}

export interface Pose {
  /** Shoulder angle from the +x axis, radians, counter-clockwise positive. */
  q1: number;
  /** Elbow angle relative to link 1, radians, counter-clockwise positive. */
  q2: number;
  elbow: { x: number; y: number };
  tip: { x: number; y: number };
  /** True when the requested point was outside the annulus and the tip was moved onto its boundary. */
  clamped: boolean;
}

export const reach = (arm: Arm) => ({
  min: Math.abs(arm.l1 - arm.l2),
  max: arm.l1 + arm.l2,
});

/**
 * Inverse kinematics on a single, fixed solution branch (q2 <= 0).
 * Staying on one branch keeps the motion continuous: the arm never "teleports"
 * between elbow configurations, which a real arm could not do either.
 * Points outside |l1 - l2| <= r <= l1 + l2 are projected radially onto the
 * nearest boundary of the workspace.
 */
export function solve(arm: Arm, x: number, y: number): Pose {
  const { min, max } = reach(arm);
  let r = Math.hypot(x, y);
  let phi = Math.atan2(y, x);
  if (r < 1e-9) phi = Math.PI / 2;
  const eps = 1e-6;
  let clamped = false;
  if (r > max - eps) {
    r = max - eps;
    clamped = Math.hypot(x, y) > max + 0.5;
  } else if (r < min + eps) {
    r = min + eps;
    clamped = Math.hypot(x, y) < min - 0.5;
  }
  const c2 = Math.min(1, Math.max(-1, (r * r - arm.l1 * arm.l1 - arm.l2 * arm.l2) / (2 * arm.l1 * arm.l2)));
  const q2 = -Math.acos(c2);
  const q1 = phi - Math.atan2(arm.l2 * Math.sin(q2), arm.l1 + arm.l2 * Math.cos(q2));
  return { q1, q2, clamped, ...forward(arm, q1, q2) };
}

export function forward(arm: Arm, q1: number, q2: number) {
  const elbow = { x: arm.l1 * Math.cos(q1), y: arm.l1 * Math.sin(q1) };
  const tip = {
    x: elbow.x + arm.l2 * Math.cos(q1 + q2),
    y: elbow.y + arm.l2 * Math.sin(q1 + q2),
  };
  return { elbow, tip };
}

/** Wrap an angle to (-pi, pi]. */
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export const deg = (a: number) => (a * 180) / Math.PI;

/** Outline of a link drawn as a slotted bar with rounded ends around two pivots. */
export function capsule(ax: number, ay: number, bx: number, by: number, w: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * w;
  const ny = (dx / len) * w;
  const f = (n: number) => n.toFixed(2);
  return [
    `M${f(ax + nx)} ${f(ay + ny)}`,
    `L${f(bx + nx)} ${f(by + ny)}`,
    `A${w} ${w} 0 0 0 ${f(bx - nx)} ${f(by - ny)}`,
    `L${f(ax - nx)} ${f(ay - ny)}`,
    `A${w} ${w} 0 0 0 ${f(ax + nx)} ${f(ay + ny)}`,
    'Z',
  ].join(' ');
}

/** SVG arc path of radius r around (cx, cy) between two math-convention angles (y up). */
export function angleArc(cx: number, cy: number, r: number, from: number, to: number) {
  const sweep = to - from;
  const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy - r * Math.sin(a)).toFixed(2)}`;
  const large = Math.abs(sweep) > Math.PI ? 1 : 0;
  // In SVG (y down) a counter-clockwise math sweep is drawn with sweep-flag 0.
  const flag = sweep > 0 ? 0 : 1;
  return `M${p(from)} A${r} ${r} 0 ${large} ${flag} ${p(to)}`;
}
