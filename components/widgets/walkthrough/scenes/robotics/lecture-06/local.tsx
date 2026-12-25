"use client";

import { apply, axisOf, origin, type Mat4, type V3 } from "@/lib/widgets/rob-lecture-06";
import { In, Text, type LineTone, type Pt, type TextTone } from "../../../primitives";
import { Arrow2, r3 } from "../lecture-02/local";
import { INK } from "../lecture-04/local";

/*
 * Drawing pieces for the kinematics lectures (6 to 8): a bracketed matrix, and coordinate
 * frames drawn in the slides' view (x towards the viewer, y to the right, z up).
 */

export type View = (p: V3) => Pt;

/** The slides' 3D view with the world origin at `o` and `s` pixels per unit. */
export const view3 = (o: Pt, s: number): View => (p) => [r3(o[0] + s * (p[1] - 0.55 * p[0])), r3(o[1] + s * (0.45 * p[0] - p[2]))];

/** The view from above: x to the right, y up the page. */
export const viewTop = (o: Pt, s: number): View => (p) => [r3(o[0] + s * p[0]), r3(o[1] - s * p[1])];

const inkOf = (t: LineTone): TextTone => (t === "navy" ? "heading" : t === "faint" ? "muted" : t);

/** A point `by` pixels past `b` on the line from `a` (for a label at an arrow's tip). */
export const past = (a: Pt, b: Pt, by: number): Pt => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [r3(b[0] + ((b[0] - a[0]) / l) * by), r3(b[1] + ((b[1] - a[1]) / l) * by)];
};

/**
 * The axes of the frame `t` (its columns), drawn from its origin. `show` picks which axes;
 * an axis pointing straight at the viewer is a dot in a ring.
 */
export function Frame({ t, view, len, labels = ["x", "y", "z"], tone = "navy", tones, width = 2.2, size = 12, show = [0, 1, 2], nudge, d }: { t: Mat4; view: View; len: number; labels?: readonly (string | null)[]; tone?: LineTone; tones?: readonly LineTone[]; width?: number; size?: number; show?: readonly (0 | 1 | 2)[]; nudge?: readonly (Pt | null)[]; d?: number }) {
  const o = view(origin(t));
  const g = show.map((i) => {
    const a = axisOf(t, i);
    const tip = view(apply(t, [i === 0 ? len : 0, i === 1 ? len : 0, i === 2 ? len : 0]));
    const c = tones?.[i] ?? tone;
    const short = Math.hypot(tip[0] - o[0], tip[1] - o[1]) < 3;
    const at = short ? ([o[0] - 13, o[1] + 13] as Pt) : past(o, tip, 10);
    const label = labels[i];
    return (
      <g key={i}>
        {short ? (
          <>
            <circle cx={o[0]} cy={o[1]} r={5.5} style={{ fill: "var(--surface)", stroke: INK[c], strokeWidth: 2 }} />
            {a[2] >= 0 ? <circle cx={o[0]} cy={o[1]} r={2} style={{ fill: INK[c] }} /> : null}
          </>
        ) : (
          <Arrow2 a={o} b={tip} tone={c} width={width} />
        )}
        {label ? <Text x={at[0] + (nudge?.[i]?.[0] ?? 0)} y={at[1] + (nudge?.[i]?.[1] ?? 0)} text={label} mono size={size} tone={inkOf(c)} /> : null}
      </g>
    );
  });
  return d === undefined ? <>{g}</> : <In d={d}>{g}</In>;
}

export type Block = { r: number; c: number; rs?: number; cs?: number; tone: LineTone };

/** A matrix in square brackets. `blocks` tints groups of cells; `tone` colours single cells. */
export function Matrix({ x, y, rows, cw = 44, rh = 24, size = 12.5, tone, blocks = [], d }: { x: number; y: number; rows: readonly (readonly string[])[]; cw?: number | readonly number[]; rh?: number; size?: number; tone?: (r: number, c: number) => TextTone | undefined; blocks?: readonly Block[]; d?: number }) {
  const widths = rows[0].map((_, i) => (typeof cw === "number" ? cw : cw[i]));
  const left = (c: number) => x + widths.slice(0, c).reduce((s, v) => s + v, 0);
  const wAll = left(widths.length) - x;
  const h = rows.length * rh;
  const bracket = (bx: number, s: number) => `M${bx + s * 6},${y} H${bx} V${y + h} H${bx + s * 6}`;
  const g = (
    <>
      {blocks.map((b, i) => (
        <rect key={i} x={left(b.c) + 2} y={y + b.r * rh + 2} width={left(b.c + (b.cs ?? 1)) - left(b.c) - 4} height={(b.rs ?? 1) * rh - 4} rx={5} style={{ fill: INK[b.tone], fillOpacity: 0.2 }} />
      ))}
      <path d={bracket(x - 3, 1)} style={{ fill: "none", stroke: "var(--heading)", strokeWidth: 1.8 }} />
      <path d={bracket(x + wAll + 3, -1)} style={{ fill: "none", stroke: "var(--heading)", strokeWidth: 1.8 }} />
      {rows.map((row, r) => row.map((v, c) => <Text key={`${r}${c}`} x={left(c) + widths[c] / 2} y={y + (r + 0.5) * rh} text={v} mono size={size} tone={tone?.(r, c) ?? "heading"} />))}
    </>
  );
  return d === undefined ? g : <In d={d}>{g}</In>;
}

/** A point with its name beside it. */
export function Spot({ at, label, tone = "gold", r = 5.5, dx = 12, dy = -10, size = 13 }: { at: Pt; label?: string; tone?: LineTone; r?: number; dx?: number; dy?: number; size?: number }) {
  return (
    <>
      <circle cx={at[0]} cy={at[1]} r={r} style={{ fill: INK[tone], stroke: "var(--surface)", strokeWidth: 1.5 }} />
      {label ? <Text x={at[0] + dx} y={at[1] + dy} text={label} mono size={size} tone={inkOf(tone)} /> : null}
    </>
  );
}
