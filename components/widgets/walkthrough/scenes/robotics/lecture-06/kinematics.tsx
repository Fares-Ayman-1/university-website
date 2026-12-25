"use client";

import type { kinematics } from "@/lib/walkthroughs/robotics/lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Box, Chip, Fade, Svg, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Arrow2, Bar, Chain, Claw, Floor, Line, Pedestal, Pin, arcPts, dir, track, useMotion } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";

// ---------- Kinematics or dynamics ----------
function Geometry({ control }: { control: string }) {
  const t = useMotion(400, 3200);
  const forces = control === "dynamics";
  const j1: Pt = [96, 196];
  const pose = (p: number) => {
    const a = track([118, 62], p);
    const b = track([20, -38], p);
    const j2 = dir(j1, 96, a);
    return { a, j2, tip: dir(j2, 88, b) };
  };
  const now = pose(t);
  const trail = Array.from({ length: 24 }, (_, i) => pose((i / 23) * t).tip);
  const box: Pt = [now.tip[0], now.tip[1] + 24];
  const chips = forces
    ? [bi("force", "القوة"), bi("torque", "العزم"), bi("mass, inertia", "الكتلة والقصور")]
    : [bi("position", "الموضع"), bi("velocity", "السرعة"), bi("acceleration", "التسارع")];
  return (
    <Svg>
      <Floor x={24} y={244} w={330} />
      <Pedestal x={j1[0]} top={200} floor={244} />
      {forces ? null : <Line pts={trail} tone="gold" width={2.2} dashed />}
      <Chain pts={[j1, now.j2, now.tip]} />
      <Stroke pts={[now.tip, [now.tip[0], now.tip[1] + 12]]} tone="navy" width={2.5} />
      <Box x={box[0] - 15} y={box[1] - 12} w={30} h={26} r={4} tone={forces ? "gold" : "outline"} />
      {forces ? (
        <>
          <Arrow2 a={[box[0], box[1] + 14]} b={[box[0], box[1] + 54]} tone="danger" width={3} />
          <Text x={box[0] + 14} y={box[1] + 22} text={bi("weight", "الوزن")} anchor="start" size={11.5} tone="danger" />
          <Arrow2 a={arcPts(j1, 34, 30, 145)[15]} b={arcPts(j1, 34, 30, 145)[16]} tone="danger" width={3} />
          <Stroke pts={arcPts(j1, 34, 30, 145)} tone="danger" width={3} />
          <Text x={j1[0] - 46} y={j1[1] - 26} text="τ" mono size={15} tone="danger" />
        </>
      ) : (
        <Dot at={now.tip} r={5} tone="gold" />
      )}
      <Text x={456} y={44} text={forces ? bi("why it moves", "لماذا يتحرك") : bi("how it moves", "كيف يتحرك")} size={14} tone="heading" d={200} />
      {chips.map((c, i) => (
        <Chip key={i} x={456} y={98 + i * 52} text={c} tone={forces ? "danger" : "gold"} size={12.5} w={150} center d={400 + i * 220} />
      ))}
    </Svg>
  );
}

// ---------- Links and joints ----------
function ChainScene() {
  const t = useMotion(500, 5200, false);
  const a1 = track([100, 100, 52, 52, 52, 52, 52], t);
  const a2 = track([60, 60, 60, 60, 4, 4, 4], t);
  const ext = track([0, 0, 0, 0, 0, 0, 52], t);
  const j1: Pt = [92, 204];
  const j2 = dir(j1, 104, a1);
  const sleeve = dir(j2, 84, a2);
  const tip = dir(j2, 104 + ext, a2);
  const active = t < 0.4 ? 0 : t < 0.7 ? 1 : 2;
  const rows = [bi("joint 1: revolute, turns", "المفصل 1: دوّار، يدور"), bi("joint 2: revolute, turns", "المفصل 2: دوّار، يدور"), bi("joint 3: prismatic, slides", "المفصل 3: منزلق، ينزلق")];
  return (
    <Svg>
      <Floor x={24} y={250} w={330} />
      <Pedestal x={j1[0]} top={208} floor={250} />
      <Bar a={j2} b={tip} t={8} tone="gold" />
      <Claw at={tip} angle={a2} open={0.8} size={0.8} />
      <Bar a={j1} b={j2} t={17} tone="slate" />
      <Bar a={j2} b={sleeve} t={17} tone="slate" />
      <Pin at={j1} r={10} tone={active === 0 ? "gold" : "outline"} />
      <Pin at={j2} r={9} tone={active === 1 ? "gold" : "outline"} />
      {rows.map((r, i) => (
        <Fade key={i} d={300 + i * 200}>
          <Dot at={[372, 62 + i * 48]} r={7} tone={i === active ? "gold" : "faint"} />
          <Text x={388} y={54 + i * 48} text={r} anchor="start" size={12} tone={i === active ? "heading" : "muted"} />
        </Fade>
      ))}
      <Chip x={456} y={226} text={bi("3 joints = 3 degrees of freedom", "3 مفاصل = 3 درجات حرية")} tone="gold" size={11.5} w={200} center d={1200} />
    </Svg>
  );
}

// ---------- Forward and inverse ----------
const L1 = 92;
const L2 = 78;
function solve(j1: Pt, target: Pt, up: 1 | -1) {
  const x = target[0] - j1[0];
  const y = j1[1] - target[1];
  const r = Math.hypot(x, y);
  const base = Math.atan2(y, x);
  const off = Math.acos((L1 * L1 + r * r - L2 * L2) / (2 * L1 * r));
  return dir(j1, L1, ((base + up * off) * 180) / Math.PI);
}
function Problems({ control }: { control: string }) {
  const t = useMotion(400, 2400);
  const j1: Pt = [92, 196];
  const goal: Pt = control === "far" ? [306, 92] : [206, 122];
  const given = (label: ReturnType<typeof bi>, x: number, y: number, tone: "navy" | "gold" | "danger", d: number) => <Box x={x} y={y} w={176} h={50} r={10} label={label} tone={tone} size={12.5} d={d} />;
  let arm;
  if (control === "forward") {
    const e = solve(j1, goal, 1);
    const a1 = (Math.atan2(j1[1] - e[1], e[0] - j1[0]) * 180) / Math.PI;
    const a2 = (Math.atan2(e[1] - goal[1], goal[0] - e[0]) * 180) / Math.PI;
    const p = dir(j1, L1, track([110, a1], t));
    const q = dir(p, L2, track([90, a2], t));
    arm = (
      <>
        <Stroke pts={arcPts(j1, 34, 0, track([110, a1], t))} tone="slate" width={2} />
        <Text x={j1[0] + 50} y={j1[1] - 16} text="θ1" mono size={12} tone="slate" />
        <Chain pts={[j1, p, q]} />
        <Text x={p[0] - 6} y={p[1] - 18} text="θ2" mono size={12} tone="slate" />
        <Dot at={q} r={6} />
      </>
    );
  } else if (control === "inverse") {
    arm = (
      <>
        <g style={{ opacity: 0.55 }}>
          <Chain pts={[j1, solve(j1, goal, -1), goal]} tone="gold" />
        </g>
        <Chain pts={[j1, solve(j1, goal, 1), goal]} />
        <Dot at={goal} r={7} tone="success" />
      </>
    );
  } else {
    const a = (Math.atan2(j1[1] - goal[1], goal[0] - j1[0]) * 180) / Math.PI;
    const p = dir(j1, L1, track([90, a], t));
    const q = dir(p, L2, track([0, a], t));
    arm = (
      <>
        <Stroke pts={arcPts(j1, L1 + L2, -14, 88, 30)} tone="muted" width={1.8} dashed />
        <Chain pts={[j1, p, q]} />
        <Dot at={goal} r={7} tone="danger" />
        <Text x={goal[0]} y={goal[1] - 34} text={bi("target", "الهدف")} size={12} tone="danger" />
        <Text x={j1[0] + 134} y={20} text={bi("edge of reach", "حدود المدى")} size={11} tone="muted" />
      </>
    );
  }
  const fwd = control === "forward";
  const answer = fwd ? bi("one hand pose", "وضع واحد لليد") : control === "inverse" ? bi("two sets of angles", "مجموعتان من الزوايا") : bi("no solution", "لا يوجد حل");
  return (
    <Svg>
      <Floor x={24} y={246} w={300} />
      <Pedestal x={j1[0]} top={200} floor={246} />
      {arm}
      {given(fwd ? bi("given: θ1, θ2", "المعطى: θ1 و θ2") : bi("given: the hand's position", "المعطى: موضع اليد"), 364, 56, "navy", 200)}
      <Fade d={600}>
        <Arrow2 a={[452, 112]} b={[452, 146]} tone="gold" width={2.5} />
      </Fade>
      {given(answer, 364, 154, control === "far" ? "danger" : "gold", 900)}
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof kinematics>>({ geometry: Geometry, chain: ChainScene, problems: Problems });
