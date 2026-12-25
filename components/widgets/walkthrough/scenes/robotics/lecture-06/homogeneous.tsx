"use client";

import type { homogeneous } from "@/lib/walkthroughs/robotics/lecture-06";
import { IDENTITY, ORDER, SHIFT, T_BOTH, T_SHIFT, apply, both, cells, moveThenTurn, mul, num, rot, rotatedOnly, shifted, trans, turnThenMove, vec, type Mat4, type V3 } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Chip, Fade, Svg, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { stage, useMotion } from "../lecture-02/local";
import { Stroke } from "../lecture-04/local";
import { Frame, Matrix, Spot, viewTop } from "./local";

// ---------- The four blocks ----------
function Blocks() {
  const x = 172;
  const y = 58;
  const cw = 54;
  const rh = 40;
  return (
    <Svg>
      <Matrix
        x={x}
        y={y}
        cw={cw}
        rh={rh}
        size={16}
        rows={[["r₁₁", "r₁₂", "r₁₃", "px"], ["r₂₁", "r₂₂", "r₂₃", "py"], ["r₃₁", "r₃₂", "r₃₃", "pz"], ["0", "0", "0", "1"]]}
        blocks={[
          { r: 0, c: 0, rs: 3, cs: 3, tone: "slate" },
          { r: 0, c: 3, rs: 3, tone: "gold" },
          { r: 3, c: 0, cs: 3, tone: "muted" },
          { r: 3, c: 3, tone: "success" },
        ]}
        d={200}
      />
      <Text x={x + 1.5 * cw} y={24} text={bi("rotation 3×3", "الدوران 3×3")} size={13.5} tone="slate" d={500} />
      <Text x={x + 4 * cw + 18} y={y + 1.35 * rh} text={bi("position 3×1", "الموضع 3×1")} anchor="start" size={13.5} tone="gold" d={900} />
      <Text x={x + 1.5 * cw} y={240} text={bi("perspective: always 0", "المنظور: دائمًا 0")} size={12.5} tone="muted" d={1300} />
      <Text x={x + 4 * cw + 18} y={y + 3.35 * rh} text={bi("scale: always 1", "المقياس: دائمًا 1")} anchor="start" size={12.5} tone="success" d={1700} />
    </Svg>
  );
}

const O: Pt = [44, 244];
const S = 16;
const view = viewTop(O, S);

/** Matrix · point = result, stacked on the right half. */
function Product({ t, p, out, d }: { t: Mat4; p: V3; out: V3; d: number }) {
  return (
    <>
      <Matrix x={298} y={42} rows={cells(t)} cw={[48, 42, 22, 26]} rh={26} size={11.5} blocks={[{ r: 0, c: 0, rs: 3, cs: 3, tone: "slate" }, { r: 0, c: 3, rs: 3, tone: "gold" }]} d={d} />
      <Matrix x={450} y={42} rows={[...p, 1].map((v) => [num(v)])} cw={20} rh={26} size={11.5} d={d + 200} />
      <Text x={482} y={94} text="=" mono size={13} tone="muted" d={d + 400} />
      <Matrix x={496} y={42} rows={[...out, 1].map((v) => [num(v)])} cw={54} rh={26} size={11.5} tone={() => "gold"} d={d + 400} />
    </>
  );
}

function PlanA() {
  return (
    <>
      <Frame t={IDENTITY} view={view} len={4} labels={["x", "y", null]} show={[0, 1]} tone="navy" />
      <Text x={O[0] - 18} y={O[1] + 14} text="A" mono size={14} tone="heading" />
    </>
  );
}

function PlanB({ t, name = "B" }: { t: Mat4; name?: string }) {
  const o = view(apply(t, [0, 0, 0]));
  return (
    <>
      <Frame t={t} view={view} len={4} labels={["x", "y", null]} show={[0, 1]} tone="gold" />
      <Text x={o[0] + 6} y={o[1] + 16} text={name} mono size={14} tone="gold" />
    </>
  );
}

// ---------- Example 2: translation ----------
function Translate() {
  const t = useMotion(700, 1900);
  const now = trans(SHIFT.by[0] * t, SHIFT.by[1] * t, 0);
  const p = view(apply(now, SHIFT.p));
  const o = view(apply(now, [0, 0, 0]));
  return (
    <Svg>
      {t < 0.05 ? null : <Stroke pts={[O, o]} tone="slate" width={2} dashed />}
      <PlanA />
      <PlanB t={now} />
      <Stroke pts={[o, p]} tone="gold" width={1.6} dashed />
      <Spot at={p} label="P" tone="danger" />
      <Product t={T_SHIFT} p={SHIFT.p} out={shifted} d={600} />
      <Text x={430} y={178} text="3 + 10 = 13" mono size={14} tone="heading" d={2000} />
      <Text x={430} y={202} text="7 + 5 = 12" mono size={14} tone="heading" d={2200} />
      <Chip x={430} y={242} text={vec(shifted)} tone="gold" size={14} center d={2500} />
    </Svg>
  );
}

// ---------- Example 3: rotation and translation ----------
function Both() {
  const t = useMotion(700, 3600, false);
  const turn = stage(t, 0, 0.42);
  const move = stage(t, 0.55, 1);
  const now = mul(trans(SHIFT.by[0] * move, SHIFT.by[1] * move, 0), rot("z", SHIFT.deg * turn));
  const p = view(apply(now, SHIFT.p));
  const o = view(apply(now, [0, 0, 0]));
  return (
    <Svg>
      {move < 0.05 ? null : <Stroke pts={[O, o]} tone="slate" width={2} dashed />}
      <PlanA />
      <PlanB t={now} />
      <Stroke pts={[o, p]} tone="gold" width={1.6} dashed />
      <Spot at={p} label="P" tone="danger" />
      <Product t={T_BOTH} p={SHIFT.p} out={both} d={600} />
      <Text x={430} y={168} text={`R·P = ${vec(rotatedOnly)}`} mono size={12.5} tone="slate" d={1500} />
      <Text x={430} y={192} text={`+ ${vec(SHIFT.by)}`} mono size={12.5} tone="gold" d={3000} />
      <Chip x={430} y={236} text={vec(both)} tone="gold" size={14} center d={4000} />
    </Svg>
  );
}

// ---------- Order ----------
function Order({ control }: { control: string }) {
  const t = useMotion(600, 3600, false);
  const base: Pt = [104, 244];
  const plan = viewTop(base, 14.5);
  const first = stage(t, 0, 0.42);
  const second = stage(t, 0.55, 1);
  const mt = control === "move-turn";
  const now = mt ? mul(trans(ORDER.move * first, 0, 0), rot("z", ORDER.deg * second)) : mul(rot("z", ORDER.deg * first), trans(ORDER.move * second, 0, 0));
  const out = mt ? moveThenTurn : turnThenMove;
  const o = plan(apply(now, [0, 0, 0]));
  const p = plan(apply(now, ORDER.p));
  const steps = mt ? [bi("1. move 10 along x", "1. إزاحة 10 على x"), bi("2. turn 90° about z", "2. دوران 90° حول z")] : [bi("1. turn 90° about z", "1. دوران 90° حول z"), bi("2. move 10 along the new x", "2. إزاحة 10 على x الجديد")];
  return (
    <Svg>
      <Frame t={IDENTITY} view={plan} len={3.4} labels={[null, null, null]} show={[0, 1]} tone="navy" />
      <Text x={base[0] - 18} y={base[1] + 14} text="0" mono size={14} tone="heading" />
      <Stroke pts={[base, o]} tone="slate" width={2} dashed />
      <Frame t={now} view={plan} len={4.6} labels={["x", null, null]} show={[0, 1]} tone="gold" width={2.8} />
      <Spot at={p} tone="danger" label="P" dx={16} dy={0} />
      <Text x={420} y={50} text={mt ? "Trans · Rot" : "Rot · Trans"} mono size={17} tone="gold" d={200} />
      {steps.map((s, i) => (
        <Fade key={i} d={600 + i * 1900}>
          <Text x={420} y={96 + i * 44} text={s} size={13} tone="heading" />
        </Fade>
      ))}
      <Chip x={420} y={212} text={`P = ${vec(out)}`} tone="gold" size={14} center d={4200} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof homogeneous>>({ blocks: Blocks, translate: Translate, both: Both, order: Order });
