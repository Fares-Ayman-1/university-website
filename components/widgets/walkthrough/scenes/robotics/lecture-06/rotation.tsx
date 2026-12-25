"use client";

import type { rotation } from "@/lib/walkthroughs/robotics/lecture-06";
import { IDENTITY, TURN, apply, cells, cosd, num, rot, sind, turned, vec, type AxisName, type V3 } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Chip, Svg, Text, type LineTone, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { arcPts, dir, useMotion } from "../lecture-02/local";
import { Stroke } from "../lecture-04/local";
import { Frame, Matrix, Spot, view3, viewTop } from "./local";

// ---------- The three basic rotations ----------
const SYMBOLIC: Record<AxisName, string[][]> = {
  x: [["1", "0", "0"], ["0", "cosθ", "−sinθ"], ["0", "sinθ", "cosθ"]],
  y: [["cosθ", "0", "sinθ"], ["0", "1", "0"], ["−sinθ", "0", "cosθ"]],
  z: [["cosθ", "−sinθ", "0"], ["sinθ", "cosθ", "0"], ["0", "0", "1"]],
};
const UNIT: Record<AxisName, V3> = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
const NAMES: readonly AxisName[] = ["x", "y", "z"];

function AxisScene({ control }: { control: string }) {
  const axis = control as AxisName;
  const deg = 38 * useMotion(500, 1900);
  const view = view3([164, 152], 108);
  const k = NAMES.indexOf(axis);
  const arc = (from: V3) => Array.from({ length: 15 }, (_, i) => view(apply(rot(axis, (deg * i) / 14), from.map((v) => v * 0.62) as unknown as V3)));
  const mark: V3 = apply(rot(axis, deg / 2), UNIT[NAMES[(k + 1) % 3]].map((v) => v * 0.78) as unknown as V3);
  return (
    <Svg>
      <Frame t={IDENTITY} view={view} len={1} tone="navy" labels={["x", "y", "z"]} />
      {NAMES.filter((n) => n !== axis).map((n) => (
        <Stroke key={n} pts={arc(UNIT[n])} tone="muted" width={2} />
      ))}
      <Frame t={rot(axis, deg)} view={view} len={0.92} tone="gold" width={3} show={[0, 1, 2].filter((i) => i !== k) as (0 | 1 | 2)[]} labels={["x′", "y′", "z′"]} />
      {deg > 14 ? <Text x={view(mark)[0]} y={view(mark)[1]} text="θ" mono size={13} tone="muted" /> : null}
      <Text x={430} y={52} text={`R(${axis}, θ)`} mono size={16} tone="gold" d={200} />
      <Matrix
        x={340}
        y={82}
        rows={SYMBOLIC[axis]}
        cw={60}
        rh={36}
        size={14}
        blocks={[
          { r: k, c: 0, cs: 3, tone: "slate" },
          { r: 0, c: k, rs: 3, tone: "slate" },
        ]}
        tone={(r, c) => (r === k && c === k ? "gold" : r === k || c === k ? "muted" : "heading")}
        d={400}
      />
      <Text x={430} y={222} text={bi(`${axis} is not affected by its own turn`, `لا يتأثر ${axis} بدورانه حول نفسه`)} size={12} tone="muted" d={900} />
    </Svg>
  );
}

// ---------- Columns are axes ----------
const COL: readonly LineTone[] = ["danger", "success", "slate"];
function Columns() {
  const deg = 30 * useMotion(400, 1800);
  const o: Pt = [128, 196];
  const view = viewTop(o, 128);
  const x1 = view([cosd(deg), sind(deg), 0]);
  return (
    <Svg>
      <Frame t={IDENTITY} view={view} len={1.12} tone="navy" labels={["x", "y", null]} show={[0, 1]} width={1.8} />
      <Stroke pts={arcPts(o, 48, 0, deg)} tone="muted" width={2} />
      <Text x={dir(o, 64, 14)[0]} y={dir(o, 64, 14)[1]} text="30°" mono size={12} tone="muted" d={1000} />
      <Stroke pts={[x1, [x1[0], o[1]]]} tone="danger" width={1.6} dashed d={1900} />
      <Stroke pts={[[o[0], x1[1]], x1]} tone="danger" width={1.6} dashed d={1900} />
      <Text x={(o[0] + x1[0]) / 2 + 20} y={o[1] + 16} text="0.866" mono size={12.5} tone="danger" d={2000} />
      <Text x={x1[0] + 24} y={(o[1] + x1[1]) / 2} text="0.5" mono size={12.5} tone="danger" d={2000} />
      <Frame t={rot("z", deg)} view={view} len={1} tones={COL} labels={["x′", "y′", "z′"]} width={3.2} />
      <Matrix
        x={346}
        y={54}
        rows={cells(rot("z", 30)).slice(0, 3).map((r) => r.slice(0, 3))}
        cw={60}
        rh={34}
        size={14}
        blocks={[0, 1, 2].map((c) => ({ r: 0, c, rs: 3, tone: COL[c] }))}
        d={500}
      />
      {["x′", "y′", "z′"].map((n, i) => (
        <Text key={n} x={376 + i * 60} y={34} text={n} mono size={14} tone={i === 0 ? "danger" : i === 1 ? "success" : "slate"} d={700 + i * 300} />
      ))}
      <Text x={436} y={184} text="0.866² + 0.5² = 1" mono size={12.5} tone="heading" d={2200} />
      <Text x={436} y={206} text="x′ · y′ = 0" mono size={12.5} tone="heading" d={2400} />
      <Chip x={436} y={244} text="R⁻¹ = Rᵀ" tone="gold" size={15} center d={2700} />
    </Svg>
  );
}

// ---------- Example 1 ----------
function Example() {
  const t = useMotion(600, 2200);
  const deg = TURN.deg * t;
  const s = 34;
  const o: Pt = [112, 226];
  const view = viewTop(o, s);
  const from = view(TURN.p);
  const at = view(apply(rot("z", deg), TURN.p));
  const r = Math.hypot(TURN.p[0], TURN.p[1]) * s;
  const a0 = (Math.atan2(TURN.p[1], TURN.p[0]) * 180) / Math.PI;
  const [c, sn] = [num(cosd(TURN.deg)), num(sind(TURN.deg))];
  const [x, y, z] = TURN.p;
  return (
    <Svg>
      <Frame t={IDENTITY} view={view} len={5.4} tone="navy" labels={["x", "y", null]} show={[0, 1]} width={1.8} />
      <Stroke pts={arcPts(o, r, a0, a0 + deg, 24)} tone="gold" width={2} dashed />
      <Stroke pts={[o, from]} tone="muted" width={1.6} />
      <Stroke pts={[o, at]} tone="gold" width={2.4} />
      <Stroke pts={arcPts(o, 40, a0, a0 + deg)} tone="muted" width={2} />
      <Text x={dir(o, 58, a0 + 30)[0]} y={dir(o, 58, a0 + 30)[1]} text="60°" mono size={12} tone="muted" d={1200} />
      <Spot at={from} tone="muted" label="(4, 3)" dx={30} dy={-4} size={12} />
      <Spot at={at} tone="gold" r={6.5} />
      <Text x={436} y={36} text="x = 4 cos60° − 3 sin60°" mono size={12} tone="heading" d={700} />
      <Text x={436} y={58} text={`= ${x} × ${c} − ${y} × ${sn} = ${num(turned[0])}`} mono size={11.5} tone="gold" d={1100} />
      <Text x={436} y={96} text="y = 4 sin60° + 3 cos60°" mono size={12} tone="heading" d={1500} />
      <Text x={436} y={118} text={`= ${x} × ${sn} + ${y} × ${c} = ${num(turned[1])}`} mono size={11.5} tone="gold" d={1900} />
      <Text x={436} y={156} text={`z = ${z}`} mono size={12} tone="heading" d={2300} />
      <Arrow pts={[[436, 172], [436, 198]]} tone="gold" d={2500} />
      <Chip x={436} y={222} text={vec(turned)} tone="gold" size={14} center d={2700} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof rotation>>({ axis: AxisScene, columns: Columns, example: Example });
