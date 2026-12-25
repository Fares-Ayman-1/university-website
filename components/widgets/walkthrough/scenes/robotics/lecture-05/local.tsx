"use client";

import { In, type LineTone, type Pt, type Tone } from "../../../primitives";
import w from "../../../../Walkthrough.module.css";
import { Arrow2, arcPts } from "../lecture-02/local";
import { INK } from "../lecture-04/local";

/*
 * Drawing pieces for Robotics · Lecture 5: a gear with real teeth, a turning arrow, a motor
 * seen from the front, and a dial. Angles are counter-clockwise with y up (lecture 2's `dir`).
 */

const f = (n: number) => n.toFixed(2);
const at = (c: Pt, r: number, deg: number) => `${f(c[0] + r * Math.cos((deg * Math.PI) / 180))},${f(c[1] - r * Math.sin((deg * Math.PI) / 180))}`;

/** A gear of `n` teeth on pitch radius `r`, turned to `angle`: a tooth sits at that angle. */
export function Gear({ c, n, r, angle = 0, tone = "slate", hub = 6 }: { c: Pt; n: number; r: number; angle?: number; tone?: Tone; hub?: number }) {
  const m = (2 * r) / n;
  const p = 360 / n;
  const [root, tip] = [r - 1.05 * m, r + 0.85 * m];
  const path = Array.from({ length: n }, (_, k) => {
    const a = angle + k * p;
    return `${k ? "L" : "M"}${at(c, root, a - 0.33 * p)} L${at(c, tip, a - 0.14 * p)} L${at(c, tip, a + 0.14 * p)} L${at(c, root, a + 0.33 * p)}`;
  }).join(" ");
  return (
    <>
      <path d={`${path} Z`} className={w.under} />
      <path d={`${path} Z`} className={`${w.shape} ${w[tone]}`} style={{ strokeWidth: 1, strokeLinejoin: "round" }} />
      {hub ? <circle cx={c[0]} cy={c[1]} r={hub} style={{ fill: "var(--surface)", stroke: "var(--border-strong)", strokeWidth: 1.2 }} /> : null}
    </>
  );
}

/** A curved arrow around `c` from one angle to another: which way something turns. */
export function Turning({ c, r, from, to, tone = "gold", d, width = 2 }: { c: Pt; r: number; from: number; to: number; tone?: LineTone; d?: number; width?: number }) {
  const pts = arcPts(c, r, from, to, 18);
  const g = (
    <>
      <path d={pts.slice(0, -1).map((p, i) => `${i ? "L" : "M"}${f(p[0])},${f(p[1])}`).join(" ")} style={{ fill: "none", stroke: INK[tone], strokeWidth: width, strokeLinecap: "round" }} />
      <Arrow2 a={pts[pts.length - 3]} b={pts[pts.length - 1]} tone={tone} width={width} />
    </>
  );
  return d === undefined ? g : <In d={d}>{g}</In>;
}

/** A motor from the front: its case, and a shaft with a pointer turned to `angle`. */
export function MotorFace({ c, r = 40, angle = 0, tone = "navy" }: { c: Pt; r?: number; angle?: number; tone?: Tone }) {
  const a = (angle * Math.PI) / 180;
  return (
    <>
      <circle cx={c[0]} cy={c[1]} r={r} className={w.under} />
      <circle cx={c[0]} cy={c[1]} r={r} className={`${w.shape} ${w[tone]}`} />
      <circle cx={c[0]} cy={c[1]} r={r * 0.62} style={{ fill: "var(--surface)", stroke: "var(--border-strong)", strokeWidth: 1.2 }} />
      <path d={`M${f(c[0])},${f(c[1])} L${f(c[0] + r * 0.5 * Math.cos(a))},${f(c[1] - r * 0.5 * Math.sin(a))}`} style={{ stroke: "var(--gold)", strokeWidth: 5, strokeLinecap: "round" }} />
      <circle cx={c[0]} cy={c[1]} r={Math.max(4, r * 0.13)} style={{ fill: "var(--heading)" }} />
    </>
  );
}

/** A dial: a ring with ticks every `step` degrees from `from` to `to`, and a pointer. */
export function Dial({ c, r = 44, angle, tone = "gold", ticks = [] }: { c: Pt; r?: number; angle: number; tone?: LineTone; ticks?: readonly number[] }) {
  const a = (angle * Math.PI) / 180;
  return (
    <>
      <circle cx={c[0]} cy={c[1]} r={r} className={w.under} />
      <circle cx={c[0]} cy={c[1]} r={r} className={`${w.shape} ${w.outline}`} />
      {ticks.map((t) => (
        <path key={t} d={`M${at(c, r - 8, t)} L${at(c, r - 2, t)}`} style={{ stroke: "var(--border-strong)", strokeWidth: 1.6 }} />
      ))}
      <path d={`M${f(c[0])},${f(c[1])} L${f(c[0] + (r - 11) * Math.cos(a))},${f(c[1] - (r - 11) * Math.sin(a))}`} style={{ stroke: INK[tone], strokeWidth: 4.5, strokeLinecap: "round" }} />
      <circle cx={c[0]} cy={c[1]} r={4.5} style={{ fill: "var(--heading)" }} />
    </>
  );
}

/** A plain rectangle in a CSS fill, with no text. */
export const Rect = ({ x, y, w: rw, h, r = 0, fill, stroke = "none", opacity }: { x: number; y: number; w: number; h: number; r?: number; fill: string; stroke?: string; opacity?: number }) => (
  <rect x={Math.round(x * 100) / 100} y={Math.round(y * 100) / 100} width={Math.round(Math.max(0, rw) * 100) / 100} height={Math.round(Math.max(0, h) * 100) / 100} rx={r} style={{ fill, stroke, fillOpacity: opacity }} />
);
