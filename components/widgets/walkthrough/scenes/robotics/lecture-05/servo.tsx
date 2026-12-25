"use client";

import type { servo } from "@/lib/walkthroughs/robotics/lecture-05";
import { servoTravel } from "@/lib/widgets/rob-lecture-05";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Chip, Curve, Svg, Text, Token, plotAt, type PlotBox, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Arrow2, Bar, Pin, dir, useMotion } from "../lecture-02/local";
import { Dot, Stroke, arc } from "../lecture-04/local";
import { Rect } from "./local";

// ---------- Inside ----------
function Inside() {
  const t = useMotion(1500, 2600);
  const horn: Pt = [508, 96];
  return (
    <Svg>
      <Box x={92} y={26} w={362} h={212} r={16} tone="ghost" dashed d={0} />
      <Text x={273} y={256} text={bi("one self-contained case", "علبة واحدة متكاملة")} size={11.5} tone="muted" d={100} />
      <Box x={108} y={52} w={100} h={88} label={bi("control", "التحكم")} sub={bi("compares", "يقارن")} tone="navy" d={200} />
      <Box x={246} y={66} w={78} h={60} label={bi("motor", "محرك")} tone="slate" d={350} />
      <Box x={362} y={66} w={74} h={60} label={bi("gears", "تروس")} tone="slate" d={500} />
      <Box x={228} y={166} w={124} h={52} label={bi("potentiometer", "مقياس الجهد")} tone="gold" d={900} />
      <Arrow pts={[[14, 96], [106, 96]]} tone="gold" d={300} dur={350} />
      <Text x={48} y={64} text={bi("target", "الهدف")} size={12} tone="heading" d={300} />
      <Arrow pts={[[209, 96], [244, 96]]} d={450} dur={250} />
      <Arrow pts={[[325, 96], [360, 96]]} d={600} dur={250} />
      <Arrow pts={[[437, 96], [486, 96]]} d={750} dur={250} />
      <Arrow pts={[[399, 127], [399, 192], [354, 192]]} tone="gold" d={950} dur={400} />
      <Arrow pts={[[227, 192], [158, 192], [158, 142]]} tone="gold" d={1200} dur={400} />
      <Bar a={horn} b={dir(horn, 42, 90 - 70 * t)} t={13} tone="gold" />
      <Pin at={horn} r={13} tone="navy" />
      <Text x={horn[0]} y={134} text={bi("output", "الخرج")} size={12} tone="heading" d={750} />
      <Text x={186} y={208} text={bi("where it is", "أين هو")} size={10.5} tone="muted" d={1300} />
      <Token pts={[[399, 127], [399, 192], [158, 192], [158, 152]]} d={1800} dur={2200} />
    </Svg>
  );
}

// ---------- Closed loop ----------
const TARGET = 60;
const smooth = (u: number) => u * u * (3 - 2 * u);
const ramp = (t: number, a: number, b: number) => smooth(Math.min(1, Math.max(0, (t - a) / (b - a))));
/** The arm's angle over the story: move to the target, get knocked down, recover. */
const armAt = (t: number) => TARGET * ramp(t, 0.04, 0.32) - 34 * ramp(t, 0.5, 0.56) + 34 * ramp(t, 0.6, 0.86);
const TRACE: PlotBox = { x: 312, y: 52, w: 214, h: 140, domain: [0, 1], range: [0, 80] };

function Correct() {
  const t = useMotion(500, 5200, false);
  const c: Pt = [70, 196];
  const angle = armAt(t);
  const tip = dir(c, 138, angle);
  const knocked = t > 0.48 && t < 0.6;
  const n = Math.max(1, Math.round(90 * t));
  const points = Array.from({ length: n + 1 }, (_, i) => [(t * i) / n, armAt((t * i) / n)] as const);
  const now = plotAt(TRACE, t, angle);
  const [tx, ty] = plotAt(TRACE, 0, TARGET);
  const path = points.map((p) => plotAt(TRACE, p[0], p[1]));
  return (
    <Svg>
      <Stroke pts={[c, dir(c, 160, TARGET)]} tone="success" width={2} dashed />
      <Text x={dir(c, 160, TARGET)[0] + 34} y={dir(c, 160, TARGET)[1] + 4} text={bi("target", "الهدف")} size={12} tone="success" />
      <Bar a={c} b={tip} t={16} tone="slate" />
      <Pin at={c} r={13} tone="navy" />
      {knocked ? <Arrow2 a={dir(tip, 58, angle + 90)} b={dir(tip, 14, angle + 90)} tone="danger" width={4} /> : null}
      <Text x={126} y={238} text={bi("knocked at the dip, then corrected", "دُفع عند الانخفاض ثم صُحّح")} size={11.5} tone="muted" d={400} />
      <Curve box={TRACE} points={[]} axes xLabel={bi("time", "الزمن")} yLabel={bi("angle", "الزاوية")} d={0} />
      <Stroke pts={[[tx, ty], [TRACE.x + TRACE.w, ty]]} tone="success" width={2} dashed />
      <Stroke pts={path} tone="gold" width={3} />
      <Dot at={now} r={5.5} tone="gold" />
      <Chip x={420} y={246} text={bi("error = target − reading", "الخطأ = الهدف − القراءة")} tone="slate" center d={600} />
    </Svg>
  );
}

// ---------- Pulse width ----------
function Pulse({ control }: { control: string }) {
  const ms = Number(control);
  const t = useMotion(500, 1400);
  const travel = 0.5 + (servoTravel(ms) - 0.5) * t;
  const angle = 180 - 180 * travel;
  const [x0, k] = [34, 12.4];
  const wide = ms * k;
  const c: Pt = [440, 186];
  // the pulse again, magnified: 1 ms = 56 px
  const z = 56;
  const zx = 96;
  return (
    <Svg>
      <Arrow pts={[[x0, 84], [x0 + 6, 84], [x0 + 6, 48], [x0 + 6 + wide, 48], [x0 + 6 + wide, 84], [x0 + 6 + 20 * k, 84], [x0 + 6 + 20 * k, 48], [x0 + 6 + 20 * k + wide, 48], [x0 + 6 + 20 * k + wide, 84], [x0 + 20 * k + 44, 84]]} tone="gold" head={false} d={100} dur={900} width={2.6} />
      <Arrow pts={[[x0 + 6, 104], [x0 + 6 + 20 * k, 104]]} both d={500} />
      <Text x={x0 + 6 + 10 * k} y={118} text={bi("about 20 ms", "نحو 20 ms")} size={11.5} tone="muted" d={600} />
      <Stroke pts={[[zx - 34, 222], [zx, 222], [zx, 172], [zx + ms * z, 172], [zx + ms * z, 222], [zx + 2 * z + 34, 222]]} tone="gold" width={3.4} d={700} />
      <Arrow pts={[[zx, 236], [zx + ms * z, 236]]} both d={900} />
      <Text x={zx + (ms * z) / 2} y={254} text={`${control} ms`} mono size={14} tone="heading" d={900} />
      <Stroke pts={arc(c[0], c[1], 92, 180, 360, 30)} tone="faint" width={2.4} dashed />
      {[0, 90, 180].map((a) => (
        <Dot key={a} at={dir(c, 92, a)} r={4} tone="muted" />
      ))}
      <Text x={c[0] - 92} y={204} text="1 ms" mono size={11} tone="muted" />
      <Text x={c[0]} y={78} text="1.5 ms" mono size={11} tone="muted" />
      <Text x={c[0] + 92} y={204} text="2 ms" mono size={11} tone="muted" />
      <Rect x={c[0] - 34} y={c[1] - 14} w={68} h={54} r={8} fill="var(--slate)" />
      <Bar a={c} b={dir(c, 74, angle)} t={14} tone="gold" />
      <Pin at={c} r={11} tone="navy" />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof servo>>({ inside: Inside, correct: Correct, pulse: Pulse });
