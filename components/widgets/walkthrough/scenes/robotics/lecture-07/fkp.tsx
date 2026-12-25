"use client";

import type { fkp } from "@/lib/walkthroughs/robotics/lecture-07";
import { LINKS, POSES, handPose } from "@/lib/widgets/rob-lecture-07";
import { num } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Chip, Fade, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Arrow2, Axes, Bar, Chain, Claw, Floor, Pedestal, Pin, dir, useMotion } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { Matrix } from "../lecture-06/local";
import { Sheet } from "./local";

// ---------- Given and find ----------
function GivenFind({ control }: { control: string }) {
  const t = useMotion(500, 1900);
  const goal = POSES[control as keyof typeof POSES] ?? POSES.one;
  const start = [90, -60, -40];
  const now = goal.map((g, i) => start[i] + (g - start[i]) * t);
  const base: Pt = [76, 208];
  const pts: Pt[] = [base];
  let a = 0;
  now.forEach((q, i) => {
    a += q;
    pts.push(dir(pts[i], LINKS[i] * 9.5, a));
  });
  const pose = handPose(goal);
  return (
    <Sheet>
      <Floor x={20} y={250} w={250} />
      <Pedestal x={base[0]} top={212} floor={250} />
      <Chain pts={pts} t={[15, 13, 10]} />
      <Claw at={pts[3]} angle={a} open={0.7} size={0.85} />
      <Axes at={pts[3]} angle={a} len={30} labels={["", ""]} tone="gold" d={300} />
      <Text x={372} y={34} text={bi("given", "المعطى")} size={12.5} tone="muted" d={100} />
      {goal.map((q, i) => (
        <Chip key={i} x={372} y={74 + i * 30} text={`θ${"₁₂₃"[i]} = ${num(q)}°`} tone="slate" size={13} w={104} center d={200 + i * 120} />
      ))}
      <Arrow pts={[[430, 104], [456, 104]]} tone="gold" d={900} width={3} />
      <Text x={506} y={34} text={bi("find", "المطلوب")} size={12.5} tone="muted" d={1000} />
      <Text x={506} y={76} text={`x = ${num(pose.at[0], 1)}`} mono size={13.5} tone="gold" d={1900} />
      <Text x={506} y={104} text={`y = ${num(pose.at[1], 1)}`} mono size={13.5} tone="gold" d={2000} />
      <Text x={506} y={132} text={`φ = ${num(pose.turn)}°`} mono size={13.5} tone="gold" d={2100} />
      <Text x={420} y={196} text={bi("x, y: where the hand is", "x و y: أين اليد")} size={12} tone="heading" d={2300} />
      <Text x={420} y={234} text={bi("φ: which way it points", "φ: إلى أين تشير")} size={12} tone="heading" d={2400} />
    </Sheet>
  );
}

// ---------- The indices cancel ----------
function Cancel() {
  const x = (i: number) => 44 + i * 78.6;
  const y = 84;
  const sup = "⁰¹²³⁴⁵⁶";
  const sub = "₀₁₂₃₄₅₆";
  return (
    <Sheet>
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <Arrow pts={[[x(i) + 15, y], [x(i + 1) - 15, y]]} tone={i < 3 ? "gold" : "slate"} d={300 + i * 220} dur={260} width={2.6} />
          <Text x={(x(i) + x(i + 1)) / 2} y={y - 22} text={`${sup[i]}T${sub[i + 1]}`} mono size={15} tone={i < 3 ? "gold" : "slate"} d={300 + i * 220} />
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y} r={14} style={{ fill: "var(--surface)", stroke: i === 0 || i === 6 ? "var(--heading)" : "var(--border-strong)", strokeWidth: 2.2 }} />
          <Text x={x(i)} y={y} text={String(i)} mono size={13.5} tone={i === 0 || i === 6 ? "heading" : "muted"} />
        </g>
      ))}
      <Text x={x(0) - 4} y={116} text={bi("base", "القاعدة")} size={11.5} tone="heading" />
      <Text x={x(6) + 2} y={116} text={bi("hand", "اليد")} size={11.5} tone="heading" />
      <Fade d={1900}>
        <Stroke pts={[[x(0), 156], [x(0), 164], [x(3) - 5, 164], [x(3) - 5, 156]]} tone="gold" width={2} />
        <Stroke pts={[[x(3) + 5, 156], [x(3) + 5, 164], [x(6), 164], [x(6), 156]]} tone="slate" width={2} />
      </Fade>
      <Text x={(x(0) + x(3)) / 2} y={184} text={bi("⁰T₃ positions the wrist", "⁰T₃ تحدد موضع الرسغ")} size={12.5} tone="gold" d={2000} />
      <Text x={(x(3) + x(6)) / 2} y={184} text={bi("³T₆ orients the tool", "³T₆ توجّه الأداة")} size={12.5} tone="slate" d={2100} />
      <Chip x={280} y={246} text="⁰T₆ = ⁰T₃ · ³T₆" tone="navy" size={16} w={190} center d={2500} />
    </Sheet>
  );
}

// ---------- The five steps ----------
function Steps() {
  const cw = 104;
  const x = (i: number) => 12 + i * (cw + 4);
  const mid = (i: number) => x(i) + cw / 2;
  const names = [bi("label the links", "رقّم الوصلات"), bi("attach the frames", "ثبّت الإطارات"), bi("fill the table", "املأ الجدول"), bi("one matrix per row", "مصفوفة لكل صف"), bi("multiply", "اضرب")];
  const a: Pt = [mid(0) - 34, 208];
  const b = dir(a, 46, 62);
  const c = dir(b, 42, -20);
  return (
    <Sheet>
      {names.map((n, i) => (
        <Fade key={i} d={200 + i * 320}>
          <Dot at={[mid(i), 34]} r={14} tone={i === 1 ? "gold" : "slate"} />
          <text x={mid(i)} y={34} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={700} style={{ fill: i === 1 ? "var(--heading)" : "var(--surface)" }}>
            {i + 1}
          </text>
          <Text x={mid(i)} y={72} text={n} size={11.5} tone="heading" />
        </Fade>
      ))}
      <Fade d={500}>
        <Bar a={a} b={b} t={11} />
        <Bar a={b} b={c} t={9} />
        <Pin at={a} r={6} />
        <Pin at={b} r={6} />
        <Text x={a[0] - 1} y={a[1] + 16} text="L0" mono size={11} tone="muted" />
        <Text x={a[0] + 1} y={a[1] - 32} text="L1" mono size={11} tone="muted" />
        <Text x={b[0] + 28} y={b[1] - 8} text="L2" mono size={11} tone="muted" />
      </Fade>
      <Axes at={[mid(1) - 14, 196]} len={42} labels={["x", "z"]} tone="gold" d={820} />
      <Fade d={1140}>
        {["θ", "α", "a", "d"].map((h, k) => (
          <Box key={h} x={mid(2) - 40 + k * 20} y={148} w={20} h={18} r={0} label={h} tone="navy" size={10.5} />
        ))}
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <Box key={`${r}${k}`} x={mid(2) - 40 + k * 20} y={166 + r * 16} w={20} h={16} r={0} tone="outline" />))}
      </Fade>
      {[0, 1].map((k) => (
        <Matrix key={k} x={mid(3) - 24} y={140 + k * 54} rows={[["·", "·", "·"], ["·", "·", "·"], ["·", "·", "·"]]} cw={16} rh={14} size={13} d={1460 + k * 150} />
      ))}
      <Text x={mid(4)} y={166} text="⁰T₁ · ¹T₂" mono size={13} tone="heading" d={1780} />
      <Text x={mid(4)} y={194} text="= ⁰T₂" mono size={14} tone="gold" d={1980} />
      <Fade d={2300}>
        <Arrow2 a={[mid(1), 236]} b={[mid(1), 216]} tone="danger" />
      </Fade>
      <Text x={mid(1)} y={247} text={bi("take care here", "انتبه هنا")} size={11.5} tone="danger" d={2300} />
    </Sheet>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof fkp>>({ "given-find": GivenFind, cancel: Cancel, steps: Steps });
