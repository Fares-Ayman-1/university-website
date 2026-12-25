"use client";

import type { planarArm } from "@/lib/walkthroughs/robotics/lecture-07";
import { PLANAR_FACTS, REACH, chain, handAt, planar } from "@/lib/widgets/rob-lecture-07";
import { num, origin } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Chip, Table, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Bar, Pin, arcPts, dir, useMotion } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { Frame, viewTop } from "../lecture-06/local";
import { Sheet, XYZ } from "./local";

// ---------- Frames and table ----------
function TableScene() {
  const t = useMotion(400, 2200);
  const T = chain(planar(100, 82, 12 + 26 * t, 66 - 24 * t));
  const view = viewTop([44, 226], 1);
  const p = T.map((m) => view(origin(m)));
  return (
    <Sheet>
      <Bar a={p[0]} b={p[1]} t={18} />
      <Bar a={p[1]} b={p[2]} t={15} />
      <Pin at={p[0]} r={8} />
      <Pin at={p[1]} r={8} />
      {T.map((m, i) => (
        <Frame key={i} t={m} view={view} len={i === 0 ? 62 : 50} labels={[`x${"₀₁₂"[i]}`, `y${"₀₁₂"[i]}`, null]} tones={XYZ} show={[0, 1, 2]} width={2.6} size={13} />
      ))}
      <Table x={330} y={62} cols={["i", "θ", "α", "a", "d"]} rows={[["1", "θ₁", "0", "L₁", "0"], ["2", "θ₂", "0", "L₂", "0"]]} cw={[34, 48, 40, 48, 40]} rh={36} size={14.5} d={600} stagger={300} cell={(_, c) => (c === 1 ? "gold" : c === 0 ? "slate" : undefined)} />
      <Text x={435} y={200} text={bi("gold: the joint variables", "بالذهبي: متغيرات المفاصل")} size={12} tone="gold" d={1500} />
      <Text x={435} y={240} text={bi("z axes point out of the page", "محاور z تخرج من الصفحة")} size={12} tone="slate" d={1700} />
    </Sheet>
  );
}

// ---------- Multiply ----------
function Multiply() {
  const o: Pt = [40, 230];
  const [t1, t2] = [30, 35];
  const p1 = dir(o, 150, t1);
  const p2 = dir(p1, 122, t1 + t2);
  const base = o[1];
  return (
    <Sheet>
      <Stroke pts={[o, [262, base]]} tone="faint" width={1.8} />
      <Stroke pts={[p1, [p1[0] + 84, p1[1]]]} tone="faint" width={1.8} dashed />
      <Stroke pts={[p1, dir(p1, 74, t1)]} tone="muted" width={1.6} dashed />
      <Bar a={o} b={p1} t={14} />
      <Bar a={p1} b={p2} t={12} tone="gold" />
      <Pin at={o} r={7} />
      <Pin at={p1} r={7} />
      <Stroke pts={arcPts(o, 46, 0, t1)} tone="slate" width={2} />
      <Text x={dir(o, 62, 12)[0]} y={dir(o, 62, 12)[1]} text="θ₁" mono size={13} tone="slate" />
      <Stroke pts={arcPts(p1, 34, 0, t1 + t2)} tone="gold" width={2.4} d={500} />
      <Text x={p2[0] + 30} y={p1[1] - 13} text="θ₁+θ₂" mono size={12} tone="gold" d={600} />
      <Stroke pts={[p1, [p1[0], base]]} tone="slate" width={1.6} dashed d={900} />
      <Stroke pts={[p2, [p2[0], base]]} tone="gold" width={1.6} dashed d={1100} />
      <Stroke pts={[[o[0], base + 12], [p1[0], base + 12]]} tone="slate" width={4} cap="butt" d={900} />
      <Stroke pts={[[p1[0], base + 12], [p2[0], base + 12]]} tone="gold" width={4} cap="butt" d={1100} />
      <Text x={(o[0] + p1[0]) / 2} y={base + 30} text="L₁C₁" mono size={13} tone="slate" d={1000} />
      <Text x={(p1[0] + p2[0]) / 2 + 4} y={base + 30} text="L₂C₁₂" mono size={13} tone="gold" d={1200} />
      <Dot at={p2} r={6} tone="navy" />
      <Text x={428} y={50} text="⁰T₂ = ⁰T₁ · ¹T₂" mono size={16} tone="heading" d={300} />
      <Text x={428} y={104} text="x = L₁C₁ + L₂C₁₂" mono size={15} tone="gold" d={1400} />
      <Text x={428} y={134} text="y = L₁S₁ + L₂S₁₂" mono size={15} tone="gold" d={1600} />
      <Text x={428} y={188} text="C₁₂ = cos(θ₁ + θ₂)" mono size={12.5} tone="muted" d={1900} />
      <Text x={428} y={210} text="S₁₂ = sin(θ₁ + θ₂)" mono size={12.5} tone="muted" d={2000} />
    </Sheet>
  );
}

// ---------- Numbers ----------
function Numbers({ control }: { control: string }) {
  const t = useMotion(400, 2000);
  const goal = Number(control);
  const from = control === "45" ? 100 : 45;
  const view = viewTop([40, 236], 0.31);
  const T = chain(planar(REACH.l1, REACH.l2, REACH.t1, from + (goal - from) * t));
  const [p0, p1, p2] = T.map((m) => view(origin(m)));
  const hand = handAt(goal);
  const dist = Math.hypot(hand[0], hand[1]);
  return (
    <Sheet>
      <Stroke pts={arcPts(p0, PLANAR_FACTS.farthest * 0.31, 0, 90, 30)} tone="muted" width={1.8} dashed />
      <Stroke pts={arcPts(p0, PLANAR_FACTS.nearest * 0.31, 0, 90, 12)} tone="muted" width={1.8} dashed />
      <Stroke pts={[[p0[0], 14], p0, [p0[0] + 232, p0[1]]]} tone="faint" width={1.6} />
      <Bar a={p0} b={p1} t={15} />
      <Bar a={p1} b={p2} t={11} tone="gold" />
      <Pin at={p0} r={7} />
      <Pin at={p1} r={6} />
      <Dot at={p2} r={6} tone="navy" />
      <Text x={p0[0] + PLANAR_FACTS.farthest * 0.31} y={p0[1] + 16} text="700" mono size={12} tone="muted" />
      <Text x={p0[0] + PLANAR_FACTS.nearest * 0.31} y={p0[1] + 16} text="100" mono size={12} tone="muted" />
      <Text x={424} y={54} text={`θ₁ + θ₂ = ${REACH.t1 + goal}°`} mono size={14} tone="heading" d={500} />
      <Text x={424} y={96} text={`x = ${num(hand[0], 1)} mm`} mono size={15} tone="gold" d={1200} />
      <Text x={424} y={124} text={`y = ${num(hand[1], 1)} mm`} mono size={15} tone="gold" d={1400} />
      <Chip x={424} y={186} text={bi(`${num(dist, 1)} mm from the base`, `${num(dist, 1)} mm من القاعدة`)} tone={control === "45" ? "slate" : "warn"} size={13} w={196} center d={1800} />
    </Sheet>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof planarArm>>({ table: TableScene, multiply: Multiply, numbers: Numbers });
