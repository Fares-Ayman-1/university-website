"use client";

import type { CSSProperties } from "react";
import type { V3 } from "@/lib/widgets/rob-lecture-06";
import { Svg, type LineTone, type Tone } from "../../../primitives";
import w from "../../../../Walkthrough.module.css";
import { r3 } from "../lecture-02/local";
import { Stroke } from "../lecture-04/local";
import type { View } from "../lecture-06/local";

/* Drawing pieces for Lectures 7 & 8: joints as barrels in the slides' 3D view, and axis lines. */

/** x is drawn red, y green and z blue in every frame of these lectures. */
export const XYZ: readonly LineTone[] = ["danger", "success", "slate"];

/**
 * The drawing area for these two lectures. The code font draws "α" almost exactly like "a", and
 * "⁰" like a degree sign, so symbols are set in the text font here.
 */
export function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <Svg>
      <g style={{ "--font-code": "var(--font-body)" } as CSSProperties}>{children}</g>
    </Svg>
  );
}

/** An upright cylinder (a joint seen in 3D), centred on `at`, `h` tall in world units. */
export function Barrel({ view, at, r = 13, h, tone = "outline" }: { view: View; at: V3; r?: number; h: number; tone?: Tone }) {
  const [x, y0] = view([at[0], at[1], at[2] - h / 2]);
  const y1 = view([at[0], at[1], at[2] + h / 2])[1];
  const ry = r3(r * 0.4);
  const body = `M${r3(x - r)},${y1} V${y0} a${r},${ry} 0 0 0 ${2 * r},0 V${y1} a${r},${ry} 0 0 0 ${-2 * r},0 Z`;
  return (
    <>
      <path d={body} className={w.under} />
      <path d={body} className={`${w.shape} ${w[tone]}`} />
      <ellipse cx={x} cy={y1} rx={r} ry={ry} className={`${w.shape} ${w[tone]}`} />
    </>
  );
}

/** A straight line through `at` along `dir`, from −`back` to +`fwd` world units: a joint axis. */
export function AxisLine({ view, at, dir, back, fwd, tone = "muted" }: { view: View; at: V3; dir: V3; back: number; fwd: number; tone?: LineTone }) {
  const p = (k: number): V3 => [at[0] + dir[0] * k, at[1] + dir[1] * k, at[2] + dir[2] * k];
  return <Stroke pts={[view(p(-back)), view(p(fwd))]} tone={tone} width={1.6} dashed />;
}
