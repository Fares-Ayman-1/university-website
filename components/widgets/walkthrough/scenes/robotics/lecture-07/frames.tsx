"use client";

import type { frames } from "@/lib/walkthroughs/robotics/lecture-07";
import { IDENTITY, mul, rot, trans, type V3 } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Chip, Fade, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Bar, Claw } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { Frame, view3 } from "../lecture-06/local";
import { AxisLine, Barrel, Sheet, XYZ } from "./local";

const Z: V3 = [0, 0, 1];
const Y: V3 = [0, 1, 0];

// ---------- The three rules ----------
function Rules({ control }: { control: string }) {
  const view = view3([112, 176], 104);
  const far = 1.75;
  const step = control === "z" ? 1 : control === "x" ? 2 : 3;
  // frame i sits on joint i+1; x_i points along the link, away from z_{i−1}
  const Ti = mul(trans(0, far, 0), rot("z", 90));
  const T0 = mul(trans(0, 0, 0), rot("z", 90));
  const names = (i: string) => [step >= 2 ? `x${i}` : null, step >= 3 ? `y${i}` : null, `z${i}`];
  const show = (step === 1 ? [2] : step === 2 ? [0, 2] : [0, 1, 2]) as (0 | 1 | 2)[];
  return (
    <Sheet>
      <AxisLine view={view} at={[0, 0, 0]} dir={Z} back={0.75} fwd={1.35} />
      <AxisLine view={view} at={[0, far, 0]} dir={Z} back={0.75} fwd={1.35} />
      <Bar a={view([0, 0, 0])} b={view([0, far, 0])} t={20} tone="slate" />
      <Barrel view={view} at={[0, 0, 0]} h={0.5} r={17} />
      <Barrel view={view} at={[0, far, 0]} h={0.5} r={17} />
      <Text x={view([0, 0, -0.55])[0] - 22} y={view([0, 0, -0.5])[1] + 10} text={bi("joint i", "المفصل i")} size={12} tone="muted" anchor="end" />
      <Text x={view([0, far, -0.55])[0] + 24} y={view([0, far, -0.5])[1] + 10} text={bi("joint i+1", "المفصل i+1")} size={12} tone="muted" anchor="start" />
      <Text x={(view([0, 0, 0])[0] + view([0, far, 0])[0]) / 2} y={view([0, 0, 0])[1] + 24} text={bi("link i", "الوصلة i")} size={12} tone="heading" />
      <Frame key={`a${step}`} t={T0} view={view} len={0.92} labels={names("ᵢ₋₁")} nudge={[null, null, [-22, 12]]} tones={XYZ} show={show.filter((k) => k === 2)} width={3.4} size={14} d={200} />
      <Frame key={`b${step}`} t={Ti} view={view} len={0.92} labels={names("ᵢ")} nudge={[null, null, [16, 12]]} tones={XYZ} show={show} width={3.4} size={14} d={500} />
      <Chip
        key={control}
        x={468}
        y={62}
        text={step === 1 ? bi("along the joint axis", "على محور المفصل") : step === 2 ? bi("normal to zᵢ₋₁", "عمودي على zᵢ₋₁") : bi("right-hand rule", "قاعدة اليد اليمنى")}
        tone={step === 1 ? "slate" : step === 2 ? "danger" : "success"}
        size={12.5}
        w={164}
        center
        d={900}
      />
    </Sheet>
  );
}

// ---------- The three cases ----------
function Cases({ control }: { control: string }) {
  const view = view3([150, 186], 100);
  const O: V3 = [0, 0, 0];
  const mid = 0.62;
  let body;
  if (control === "skew") {
    const a: V3 = [0, 0, mid];
    const b: V3 = [0, 1.6, mid];
    body = (
      <>
        <AxisLine view={view} at={O} dir={Z} back={0.5} fwd={1.55} />
        <AxisLine view={view} at={b} dir={[1, 0, 0]} back={1} fwd={1.1} />
        <Stroke pts={[view(a), view(b)]} tone="gold" width={5} opacity={0.6} d={300} />
        <Frame t={mul(trans(0, 0, 0), rot("z", 90))} view={view} len={0.45} labels={[null, null, "zᵢ₋₁"]} nudge={[null, null, [24, 14]]} tones={XYZ} show={[2]} width={3} size={14} />
        <Frame t={[[0, 0, 1, 0], [1, 0, 0, 1.6], [0, 1, 0, mid], [0, 0, 0, 1]]} view={view} len={0.72} labels={["xᵢ", null, "zᵢ"]} nudge={[null, null, [16, 6]]} tones={XYZ} show={[0, 2]} width={3.2} size={14} d={600} />
        <Dot at={view(a)} r={5} tone="gold" d={300} />
        <Dot at={view(b)} r={5} tone="navy" d={600} />
        <Text x={view(b)[0] - 4} y={view(b)[1] - 20} text="Oᵢ" mono size={13} tone="heading" d={700} />
        <Text x={(view(a)[0] + view(b)[0]) / 2} y={view(a)[1] - 20} text="a" mono size={14} tone="gold" d={500} />
        <Text x={view(O)[0] - 16} y={(view(O)[1] + view(a)[1]) / 2 + 6} text="d" mono size={14} tone="gold" d={500} />
        <Dot at={view(O)} r={4} tone="slate" />
      </>
    );
  } else if (control === "parallel") {
    const b: V3 = [0, 1.6, 0];
    body = (
      <>
        <AxisLine view={view} at={O} dir={Z} back={0.5} fwd={1.55} />
        <AxisLine view={view} at={b} dir={Z} back={0.5} fwd={1.55} />
        {[0.35, 0.7, 1.05].map((h, i) => (
          <Stroke key={h} pts={[view([0, 0, h]), view([0, 1.6, h])]} tone="faint" width={2} dashed d={300 + i * 120} />
        ))}
        <Stroke pts={[view(O), view(b)]} tone="gold" width={5} opacity={0.6} d={800} />
        <Frame t={mul(trans(0, 0, 0), rot("z", 90))} view={view} len={1.3} labels={[null, null, "zᵢ₋₁"]} nudge={[null, null, [-22, 12]]} tones={XYZ} show={[2]} width={3} size={14} />
        <Frame t={mul(trans(0, 1.6, 0), rot("z", 90))} view={view} len={1.3} labels={[null, null, "zᵢ"]} nudge={[null, null, [16, 12]]} tones={XYZ} show={[2]} width={3} size={14} />
        <Frame t={mul(trans(0, 1.6, 0), rot("z", 90))} view={view} len={0.62} labels={["xᵢ", null, null]} tones={XYZ} show={[0]} width={3.2} size={14} d={1000} />
        <Dot at={view(O)} r={5} tone="slate" />
        <Dot at={view(b)} r={5} tone="navy" d={1000} />
        <Text x={view(O)[0] - 26} y={view(O)[1] + 4} text="Oᵢ₋₁" mono size={13} tone="heading" />
        <Text x={view(b)[0] + 18} y={view(b)[1] + 20} text="Oᵢ" mono size={13} tone="heading" d={1000} />
        <Text x={(view(O)[0] + view(b)[0]) / 2} y={view(O)[1] + 18} text="a" mono size={14} tone="gold" d={900} />
      </>
    );
  } else {
    const p: V3 = [0, 0, mid];
    const plane = ([[0, -0.35, -0.3], [0, 1.6, -0.3], [0, 1.6, 1.5], [0, -0.35, 1.5]] as V3[]).map(view);
    body = (
      <>
        <polygon points={plane.map((q) => q.join(",")).join(" ")} style={{ fill: "var(--slate)", fillOpacity: 0.12 }} />
        <AxisLine view={view} at={O} dir={Z} back={0.45} fwd={1.55} />
        <AxisLine view={view} at={p} dir={Y} back={0.5} fwd={1.7} />
        <Frame t={trans(0, 0, 0)} view={view} len={0.4} labels={[null, null, "zᵢ₋₁"]} nudge={[null, null, [26, 18]]} tones={XYZ} show={[2]} width={3} size={14} />
        <Frame t={[[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, mid], [0, 0, 0, 1]]} view={view} len={1.15} labels={["xᵢ", null, "zᵢ"]} nudge={[null, null, [-8, 16]]} tones={XYZ} show={[0, 2]} width={3.2} size={14} d={500} />
        <Dot at={view(p)} r={5.5} tone="navy" d={500} />
        <Text x={view(p)[0] + 20} y={view(p)[1] - 16} text="Oᵢ" mono size={13} tone="heading" d={600} />
      </>
    );
  }
  const text = control === "skew" ? bi("one common normal", "عمود مشترك واحد") : control === "parallel" ? bi("choose the one with d = 0", "اختر العمود الذي d فيه 0") : bi("they meet, so a = 0", "يتقاطعان، إذن a = 0");
  return (
    <Sheet>
      {body}
      <Chip key={control} x={456} y={244} text={text} tone="gold" size={12.5} w={186} center d={1200} />
    </Sheet>
  );
}

// ---------- The two ends ----------
function Ends() {
  const left = view3([120, 188], 92);
  const right = view3([350, 156], 92);
  const free = [35, 70, 105];
  const hand: V3 = [0, 1.15, 0];
  const h = right(hand);
  return (
    <Sheet>
      <Text x={120} y={28} text={bi("frame 0", "الإطار 0")} size={14} tone="heading" />
      <Text x={416} y={28} text={bi("frame n", "الإطار n")} size={14} tone="heading" />
      <AxisLine view={left} at={[0, 0, 0]} dir={Z} back={0.5} fwd={1.3} />
      <Barrel view={left} at={[0, 0, 0]} h={0.4} r={18} />
      {free.map((deg, i) => (
        <Fade key={deg} d={500 + i * 200}>
          <g style={{ opacity: 0.45 }}>
            <Frame t={rot("z", deg)} view={left} len={0.95} labels={[null, null, null]} tones={XYZ} show={[0]} width={2.4} />
          </g>
        </Fade>
      ))}
      <Frame t={IDENTITY} view={left} len={0.95} labels={["x₀", null, "z₀"]} nudge={[null, null, [16, 12]]} tones={XYZ} show={[0, 2]} width={3.4} size={14} d={200} />
      <Text x={120} y={250} text={bi("x₀: your choice", "x₀: من اختيارك")} size={12} tone="danger" d={1100} />
      <Stroke pts={[[250, 40], [250, 250]]} tone="faint" width={1.4} />
      <AxisLine view={right} at={[0, 0, 0]} dir={Z} back={0.5} fwd={1.2} />
      <Bar a={right([0, 0, 0])} b={h} t={16} tone="slate" />
      <Barrel view={right} at={[0, 0, 0]} h={0.42} r={16} />
      <Claw at={[h[0], h[1]] as Pt} angle={0} open={1} size={1.35} />
      <Frame t={IDENTITY} view={right} len={0.85} labels={[null, null, "zₙ₋₁"]} nudge={[null, null, [-24, 12]]} tones={XYZ} show={[2]} width={3.2} size={14} d={300} />
      <Frame t={mul(trans(0, 1.37, 0), rot("z", 90))} view={right} len={0.85} labels={[null, null, "zₙ"]} tones={XYZ} show={[2]} width={3.2} size={14} d={700} />
      <Arrow pts={[[right([0, 0, 0.55])[0] + 8, right([0, 0, 0.55])[1]], [right([0, 1.37, 0.55])[0] - 8, right([0, 1.37, 0.55])[1]]]} tone="muted" both dashed d={1000} />
      <Text x={right([0, 0.68, 0])[0]} y={right([0, 0, 0.55])[1] - 24} text={bi("parallel", "متوازيان")} size={11.5} tone="muted" d={1100} />
      <Dot at={right([0, 1.37, 0])} r={5} tone="navy" d={700} />
      <Text x={right([0, 1.37, 0])[0]} y={right([0, 1.37, 0])[1] + 50} text={bi("Oₙ: centre of the hand", "Oₙ: مركز اليد")} size={12} tone="heading" d={1300} />
    </Sheet>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof frames>>({ rules: Rules, cases: Cases, ends: Ends });
