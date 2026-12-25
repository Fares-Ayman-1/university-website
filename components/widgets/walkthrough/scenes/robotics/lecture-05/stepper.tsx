"use client";

import type { stepper } from "@/lib/walkthroughs/robotics/lecture-05";
import { STEP_FACTS, TOOTHED } from "@/lib/widgets/rob-lecture-05";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Box, Chip, Svg, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Arrow2, Bar, Poly, dir, useMotion } from "../lecture-02/local";
import { Stroke } from "../lecture-04/local";
import { Dial, Gear, Rect } from "./local";

/** Progress of `n` steps that each move quickly and then rest: how many steps, with fractions. */
function stepped(t: number, n: number) {
  const x = Math.min(t * n, n);
  const k = Math.min(Math.floor(x), n - 1);
  const m = Math.min(1, (x - k) / 0.45);
  return { done: k + m * m * (3 - 2 * m), index: k };
}

/** Coil k (0–3) sits at the top, right, bottom, left: the order the slides number them. */
const coilAngle = (k: number) => 90 - 90 * k;

// ---------- Four coils ----------
function FourCoils() {
  const t = useMotion(700, 5200, false);
  const c: Pt = [150, 140];
  const { done, index } = stepped(t, 4);
  const angle = 90 - 90 * done;
  const active = t === 0 ? 0 : (index + 1) % 4;
  const [x0, slot] = [326, 40];
  return (
    <Svg>
      <circle cx={c[0]} cy={c[1]} r={122} style={{ fill: "none", stroke: "var(--border-strong)", strokeWidth: 9 }} />
      {[0, 1, 2, 3].map((k) => {
        const p = dir(c, 96, coilAngle(k));
        return <Box key={k} x={p[0] - 20} y={p[1] - 20} w={40} h={40} r={7} label={String(k + 1)} tone={k === active ? "gold" : "outline"} mono size={15} />;
      })}
      <Bar a={dir(c, 62, angle)} b={c} t={24} tone="danger" />
      <Bar a={c} b={dir(c, 62, angle + 180)} t={24} tone="slate" />
      <circle cx={c[0]} cy={c[1]} r={7} style={{ fill: "var(--surface)", stroke: "var(--heading)", strokeWidth: 2.5 }} />
      <Text x={426} y={26} text={bi("coils switched on in turn", "تشغيل الملفات بالتتابع")} size={12} tone="heading" d={100} />
      {[1, 2, 3, 0].map((coil, row) => {
        const y = 78 + row * 36;
        const on = done > row;
        return (
          <g key={coil}>
            <Text x={x0 - 14} y={y} text={String(coil + 1)} mono size={12} tone={coil === active ? "gold" : "muted"} />
            <Stroke pts={[[x0, y + 9], [x0 + 4 * slot + 16, y + 9]]} tone="faint" width={1.4} />
            {on ? <Rect x={x0 + 8 + row * slot} y={y - 11} w={slot} h={20} fill="var(--gold)" /> : null}
            {on ? <Text x={x0 + 28 + row * slot} y={y - 1} text={`${(row + 1) * 90}°`} mono size={11} tone="heading" /> : null}
          </g>
        );
      })}
      <Chip x={426} y={246} text={bi(`${STEP_FACTS.simple} pulses = one full turn`, `${STEP_FACTS.simple} نبضات = دورة كاملة`)} tone="slate" center d={900} />
    </Svg>
  );
}

// ---------- The toothed disc ----------
function Toothed() {
  const t = useMotion(800, 6000, false);
  const c: Pt = [150, 140];
  const { done, index } = stepped(t, TOOTHED.coils);
  const turned = STEP_FACTS.toothedAngle * done;
  const active = t === 0 ? 0 : (index + 1) % TOOTHED.coils;
  const pitch = 360 / TOOTHED.teeth;
  const r = 78;
  return (
    <Svg>
      <circle cx={c[0]} cy={c[1]} r={122} style={{ fill: "none", stroke: "var(--border-strong)", strokeWidth: 9 }} />
      {[0, 1, 2, 3].map((k) => {
        const a = coilAngle(k);
        const tone = k === active ? "gold" : "outline";
        // three pole teeth, one pitch apart, facing the disc
        const teeth = [-1, 0, 1].map((i) => [dir(c, r + 8, a + i * pitch), dir(c, r + 17, a + i * pitch)] as const);
        const body = [dir(c, r + 20, a + 1.4 * pitch), dir(c, r + 41, a + 1.2 * pitch), dir(c, r + 41, a - 1.2 * pitch), dir(c, r + 20, a - 1.4 * pitch)];
        const n = dir(c, r + 26, a);
        return (
          <g key={k}>
            <Poly pts={body} tone={tone} />
            {teeth.map(([p, q], i) => (
              <Stroke key={i} pts={[p, q]} tone={k === active ? "gold" : "muted"} width={6} cap="butt" />
            ))}
            <Text x={n[0]} y={n[1]} text={String(k + 1)} mono size={11.5} tone="heading" />
          </g>
        );
      })}
      <Gear c={c} n={TOOTHED.teeth} r={r} angle={90 - turned} tone="slate" hub={10} />
      <Stroke pts={[c, dir(c, 62, 90)]} tone="faint" width={2} dashed />
      <Stroke pts={[dir(c, 14, 90 - turned), dir(c, 64, 90 - turned)]} tone="gold" width={5} />
      <Text x={428} y={40} text={bi(`turned ${turned.toFixed(1)}°`, `دار ${turned.toFixed(1)}°`)} size={19} tone="gold" />
      <Text x={428} y={104} text={bi(`${STEP_FACTS.toothedAngle}° per step`, `${STEP_FACTS.toothedAngle}° لكل خطوة`)} size={13} tone="heading" d={300} />
      <Text x={428} y={152} text={bi(`${TOOTHED.coils} steps = one tooth (${pitch}°)`, `${TOOTHED.coils} خطوات = سنّ واحد (${pitch}°)`)} size={13} tone="heading" d={500} />
      <Chip x={428} y={214} text={bi(`${TOOTHED.teeth} × ${TOOTHED.coils} = ${STEP_FACTS.toothed} steps a turn`, `${TOOTHED.teeth} × ${TOOTHED.coils} = ${STEP_FACTS.toothed} خطوة في الدورة`)} tone="gold" center size={12.5} d={700} />
    </Svg>
  );
}

// ---------- Open loop ----------
const PULSES = 6;
const STEP = 30;

function OpenLoop({ control }: { control: string }) {
  const heavy = control === "heavy";
  const t = useMotion(500, 4200, false);
  const { done, index } = stepped(t, PULSES);
  const sent = t === 0 ? 0 : index + 1;
  // with too much load, pulses 3 and 4 pass without a step
  const real = heavy ? (done <= 2 ? done : done <= 4 ? 2 : done - 2) : done;
  const ticks = Array.from({ length: 12 }, (_, k) => k * STEP);
  const [a, b]: [Pt, Pt] = [[130, 138], [430, 138]];
  return (
    <Svg>
      <Text x={a[0]} y={34} text={bi("what the controller believes", "ما يعتقده المتحكِّم")} size={12} tone="heading" d={0} />
      <Text x={b[0]} y={34} text={bi("where the shaft really is", "أين العمود فعلًا")} size={12} tone="heading" d={0} />
      <Dial c={a} r={62} angle={90 - STEP * done} ticks={ticks} tone="navy" />
      <Dial c={b} r={62} angle={90 - STEP * real} ticks={ticks} tone={heavy && done > 2.4 ? "danger" : "gold"} />
      {Array.from({ length: PULSES }, (_, k) => {
        const x = 214 + k * 22;
        const lost = heavy && (k === 2 || k === 3);
        return k < sent ? <Stroke key={k} pts={[[x, 150], [x + 5, 150], [x + 5, 122], [x + 15, 122], [x + 15, 150], [x + 20, 150]]} tone={lost ? "danger" : "gold"} width={2.4} /> : null;
      })}
      <Arrow2 a={[212, 170]} b={[352, 170]} tone="muted" d={200} />
      <Text x={280} y={98} text={bi(`${sent} pulses`, `${sent} نبضات`)} size={12.5} tone="heading" />
      <Text x={a[0]} y={222} text={bi(`${sent} steps counted`, `${sent} خطوات معدودة`)} size={12} />
      <Chip
        x={b[0]}
        y={236}
        text={heavy ? bi("2 steps missed, unnoticed", "ضاعت خطوتان دون أن يُلاحظ ذلك") : bi("every step made", "تمت كل الخطوات")}
        tone={heavy ? "danger" : "success"}
        center
        d={heavy ? 2600 : 3800}
      />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof stepper>>({ "four-coils": FourCoils, toothed: Toothed, "open-loop": OpenLoop });
