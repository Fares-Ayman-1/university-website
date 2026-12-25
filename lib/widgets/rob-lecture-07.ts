/**
 * Forward kinematics with Denavit-Hartenberg tables, for robotics lectures 7 and 8: the D-H
 * matrix, chains of frames, and the arms worked on the slides. Pure and client-safe; the
 * drawings place every link and frame with these functions.
 *
 * Sources: the lecture 7–8 slides (3 to 40) and book Ch 9 (pp. 184–203).
 */
import { IDENTITY, apply, cosd, mul, num, origin, rot, sind, trans, vec, type Mat4, type V3 } from "./rob-lecture-06";

/** One row of a D-H table (angles in degrees). */
export type Row = { theta: number; d: number; a: number; alpha: number };

/** Rot(z, θ) · Trans(0, 0, d) · Trans(a, 0, 0) · Rot(x, α): the matrix on slide 14. */
export const dh = (r: Row): Mat4 => mul(rot("z", r.theta), trans(0, 0, r.d), trans(r.a, 0, 0), rot("x", r.alpha));

/** ⁰T₀, ⁰T₁, …, ⁰Tₙ */
export function chain(rows: readonly Row[]): Mat4[] {
  const out: Mat4[] = [IDENTITY];
  for (const r of rows) out.push(mul(out[out.length - 1], dh(r)));
  return out;
}

/* ---------- The arms ---------- */

/** Two-link planar arm (slides 15–19). */
export const planar = (l1: number, l2: number, t1: number, t2: number): Row[] => [
  { theta: t1, d: 0, a: l1, alpha: 0 },
  { theta: t2, d: 0, a: l2, alpha: 0 },
];
/** Three revolute joints (slides 29–34). */
export const arm3R = (a1: number, a2: number, a3: number, t1: number, t2: number, t3: number): Row[] => [
  { theta: t1, d: a1, a: 0, alpha: 90 },
  { theta: t2, d: 0, a: a2, alpha: 0 },
  { theta: t3, d: 0, a: a3, alpha: 0 },
];
/** Revolute, prismatic, prismatic (slides 35–37). */
export const armRPP = (d1: number, d2: number, d3: number, t1: number): Row[] => [
  { theta: t1, d: d1, a: 0, alpha: 0 },
  { theta: 0, d: d2, a: 0, alpha: -90 },
  { theta: 0, d: d3, a: 0, alpha: 0 },
];
/** Revolute, revolute, prismatic (slides 20–21); θ2 is the table's angle, 90° ahead of the link. */
export const armRRP = (l1: number, t1: number, t2: number, d3: number): Row[] => [
  { theta: t1, d: 0, a: l1, alpha: 0 },
  { theta: t2, d: 0, a: 0, alpha: 90 },
  { theta: 0, d: d3, a: 0, alpha: 0 },
];

/* ---------- The worked numbers ---------- */

/** Book Example 9.1 (p. 193), in mm. */
export const REACH = { l1: 400, l2: 300, t1: 30, t2: 45 } as const;
export const handAt = (t2: number = REACH.t2): V3 => origin(chain(planar(REACH.l1, REACH.l2, REACH.t1, t2))[2]);
const hand = handAt();
export const PLANAR_FACTS = {
  x: num(hand[0], 1),
  y: num(hand[1], 1),
  angle: REACH.t1 + REACH.t2,
  distance: num(Math.hypot(hand[0], hand[1]), 1),
  farthest: REACH.l1 + REACH.l2,
  nearest: REACH.l1 - REACH.l2,
  /** Slide 19: the coefficients of L1 and L2 at θ1 = 10°, θ2 = −15° */
  slideX: `${num(cosd(10))}, ${num(cosd(-5))}`,
  slideY: `${num(sind(10))}, ${num(sind(-5))}`,
} as const;

/** The arm whose matrix is read column by column: RPP at θ1 = 30°. */
export const READ = { d1: 0.5, d2: 0.6, d3: 1.2, t1: 30 } as const;
export const T_READ = chain(armRPP(READ.d1, READ.d2, READ.d3, READ.t1))[3];
export const MATRIX_FACTS = { position: vec(origin(T_READ)) } as const;

/** One general move from frame i−1 to frame i, for the four-parameter drawing. */
export const MOVES: Row = { theta: 70, d: 0.75, a: 1.3, alpha: 50 };

/** A three-link planar arm for "joint values in, hand pose out". */
export const POSES = {
  one: [70, -50, -30],
  two: [110, -70, 20],
  three: [40, 25, -90],
} as const;
export const LINKS = [10, 8, 4] as const;
export function handPose(angles: readonly number[]): { at: V3; turn: number } {
  const rows = angles.map((theta, i) => ({ theta, d: 0, a: LINKS[i], alpha: 0 }));
  return { at: apply(chain(rows)[3], [0, 0, 0]), turn: angles.reduce((s, v) => s + v, 0) };
}
