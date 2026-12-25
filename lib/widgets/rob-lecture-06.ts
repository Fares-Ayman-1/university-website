/**
 * Frames and transformations for robotics lectures 6 to 8 (Robot Kinematics): 4×4
 * homogeneous matrices, their product and inverse, and the worked examples of lecture 6.
 * Pure and client-safe; every number the page and its drawings show is computed here.
 *
 * Sources: the lecture 6 slides (examples 1 to 6) and book Ch 8 (pp. 165–183).
 */

export type V3 = readonly [number, number, number];
/** A 4×4 homogeneous transformation, row by row. */
export type Mat4 = readonly (readonly number[])[];

const rad = (deg: number) => (deg * Math.PI) / 180;
export const cosd = (deg: number) => Math.cos(rad(deg));
export const sind = (deg: number) => Math.sin(rad(deg));

export const trans = (a: number, b: number, c: number): Mat4 => [
  [1, 0, 0, a],
  [0, 1, 0, b],
  [0, 0, 1, c],
  [0, 0, 0, 1],
];
export const IDENTITY = trans(0, 0, 0);

export type AxisName = "x" | "y" | "z";
/** The basic rotation about one axis, as a 4×4 matrix with no translation. */
export function rot(axis: AxisName, deg: number): Mat4 {
  const c = cosd(deg);
  const s = sind(deg);
  if (axis === "x") return [[1, 0, 0, 0], [0, c, -s, 0], [0, s, c, 0], [0, 0, 0, 1]];
  if (axis === "y") return [[c, 0, s, 0], [0, 1, 0, 0], [-s, 0, c, 0], [0, 0, 0, 1]];
  return [[c, -s, 0, 0], [s, c, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
}

export const mul = (...ms: Mat4[]): Mat4 => ms.reduce((a, b) => a.map((row) => [0, 1, 2, 3].map((j) => row.reduce((s, v, k) => s + v * b[k][j], 0))));

/** T · (p, 1) */
export const apply = (t: Mat4, p: V3): V3 => [0, 1, 2].map((i) => t[i][0] * p[0] + t[i][1] * p[1] + t[i][2] * p[2] + t[i][3]) as unknown as V3;
/** The origin of the frame (fourth column). */
export const origin = (t: Mat4): V3 => [t[0][3], t[1][3], t[2][3]];
/** One axis of the frame (first, second or third column). */
export const axisOf = (t: Mat4, i: 0 | 1 | 2): V3 => [t[0][i], t[1][i], t[2][i]];

/** [R p; 0 1]⁻¹ = [Rᵀ −Rᵀp; 0 1] */
export function inverse(t: Mat4): Mat4 {
  const p = origin(t);
  const rows = ([0, 1, 2] as const).map((i) => {
    const a = axisOf(t, i);
    return [...a, -(a[0] * p[0] + a[1] * p[1] + a[2] * p[2])];
  });
  return [...rows, [0, 0, 0, 1]];
}

/** A number to at most `dp` decimals, with a true minus sign and no trailing zeros. */
export function num(v: number, dp = 3): string {
  const s = Number(v.toFixed(dp));
  return (Object.is(s, -0) ? 0 : s).toString().replace("-", "−");
}
export const vec = (p: V3, dp = 3) => `(${p.map((v) => num(v, dp)).join(", ")})`;
export const cells = (m: Mat4, dp = 3) => m.map((row) => row.map((v) => num(v, dp)));

/* ---------- The examples ---------- */

/** Slides 12 and 30: the same point, turned by +60° about z and turned back. */
export const TURN = { p: [4, 3, 2] as V3, deg: 60 } as const;
export const turned = apply(rot("z", TURN.deg), TURN.p);
export const turnedBack = apply(inverse(rot("z", TURN.deg)), TURN.p);

/** Slides 18–20 (translation only) and 21–22 (with a 30° turn); 27–29 go back. */
export const SHIFT = { p: [3, 7, 0] as V3, by: [10, 5, 0] as V3, deg: 30 } as const;
export const T_SHIFT = trans(...SHIFT.by);
export const T_BOTH = mul(T_SHIFT, rot("z", SHIFT.deg));
export const shifted = apply(T_SHIFT, SHIFT.p);
export const both = apply(T_BOTH, SHIFT.p);
export const rotatedOnly = apply(rot("z", SHIFT.deg), SHIFT.p);

/** Slides 25–26: the inverse of a 30° turn with P = (4, 3, 0). */
export const INV = { p: [4, 3, 0] as V3, deg: 30 } as const;
export const T_INV = mul(trans(...INV.p), rot("z", INV.deg));
export const invOrigin = origin(inverse(T_INV));
/** Where you land when you only negate p: −p walked along the new axes. */
export const wrongLanding = apply(T_INV, [-INV.p[0], -INV.p[1], 0]);

/** Book Example 8.3 (p. 174), and the same two moves in the other order. */
export const ORDER = { move: 10, deg: 90, p: [3, 0, 0] as V3 } as const;
export const moveThenTurn = apply(mul(trans(ORDER.move, 0, 0), rot("z", ORDER.deg)), ORDER.p);
export const turnThenMove = apply(mul(rot("z", ORDER.deg), trans(ORDER.move, 0, 0)), ORDER.p);

export const FRAME_FACTS = { inA: vec(shifted), inB: vec(SHIFT.p) } as const;
export const ROTATION_FACTS = { turned: vec(turned) } as const;
export const HOMOGENEOUS_FACTS = { shifted: vec(shifted), both: vec(both), moveThenTurn: vec(moveThenTurn), turnThenMove: vec(turnThenMove) } as const;
export const INVERSE_FACTS = { column: vec(invOrigin), back: vec(apply(inverse(T_SHIFT), shifted)) } as const;
