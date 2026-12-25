"use client";

import type { frames } from "@/lib/walkthroughs/robotics/lecture-06";
import { IDENTITY, SHIFT, T_SHIFT, shifted, vec } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Chip, Fade, Mark, Svg, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Axes, Chain, Claw, Floor, Pedestal, clawTip, dir, track, useMotion } from "../lecture-02/local";
import { Rect } from "../lecture-05/local";
import { Frame, Spot, viewTop } from "./local";

// ---------- Position is half the answer ----------
function SixNumbers({ control }: { control: string }) {
  const t = useMotion(500, 2000);
  const ok = control === "both";
  const c: Pt = [168, 142];
  // opening between the jaws: they start 66 apart and close on whatever they meet
  const open = ok ? track([66, 32], t) : 66;
  const jaw = (s: number) => {
    const off = s * (open / 2 + 8);
    return ok ? <Rect key={s} x={c[0] - 26} y={c[1] + off - 8} w={52} h={16} r={4} fill="var(--heading)" /> : <Rect key={s} x={c[0] + off - 8} y={c[1] - 26} w={16} h={52} r={4} fill="var(--danger)" />;
  };
  const rows: [string, string][] = [
    ["x", "roll"],
    ["y", "pitch"],
    ["z", "yaw"],
  ];
  return (
    <Svg>
      <Text x={c[0]} y={34} text={bi("seen from above", "منظر علوي")} size={12} tone="muted" />
      <Rect x={c[0] - 92} y={c[1] - 16} w={184} h={32} r={5} fill="var(--gold)" />
      {[-1, 1].map(jaw)}
      <circle cx={c[0]} cy={c[1]} r={4.5} style={{ fill: "var(--surface)", stroke: "var(--heading)", strokeWidth: 2 }} />
      <Chip x={c[0]} y={234} text={ok ? bi("the jaws close on the part", "يطبق الفكّان على القطعة") : bi("the jaws land on the part", "ينزل الفكّان فوق القطعة")} tone={ok ? "success" : "danger"} center d={900} />
      <Text x={400} y={42} text={bi("position", "الموضع")} size={13} tone="heading" d={200} />
      <Text x={500} y={42} text={bi("orientation", "الاتجاه")} size={13} tone="heading" d={200} />
      {rows.map(([p, o], i) => (
        <Fade key={p} d={300 + i * 150}>
          <Text x={388} y={98 + i * 40} text={p} mono size={15} tone="heading" />
          <Mark x={414} y={98 + i * 40} ok r={9} />
          <Text x={486} y={98 + i * 40} text={o} mono size={13} tone={ok ? "heading" : "muted"} />
          <Mark x={526} y={98 + i * 40} ok={ok} r={9} />
        </Fade>
      ))}
      <Text x={450} y={234} text={ok ? "3 + 3 = 6" : "3"} mono size={18} tone="gold" d={900} />
    </Svg>
  );
}

// ---------- Frames in a cell ----------
function CellFrames() {
  const t = useMotion(500, 3600);
  const j1: Pt = [208, 178];
  const a1 = track([112, 66], t);
  const a2 = track([24, -18], t);
  const a3 = track([-30, -90], t);
  const j2 = dir(j1, 82, a1);
  const j3 = dir(j2, 86, a2);
  const tip = dir(j3, 24, a3);
  const tcp = clawTip(tip, a3, 0.9);
  return (
    <Svg>
      <Floor x={14} y={246} w={532} />
      <Pedestal x={j1[0]} top={182} floor={246} />
      <Box x={388} y={208} w={120} h={38} r={3} tone="outline" />
      <Rect x={430} y={182} w={34} h={26} r={3} fill="var(--slate)" />
      <Chain pts={[j1, j2, j3, tip]} t={[16, 13, 10]} />
      <Claw at={tip} angle={a3} open={0.7} size={0.9} />
      <Axes at={[40, 240]} len={42} labels={["x", "z"]} tone="navy" d={200} />
      <Text x={104} y={196} text={bi("world", "العالم")} size={12.5} tone="heading" d={200} />
      <Axes at={j1} len={36} labels={["", ""]} tone="gold" d={500} />
      <Text x={j1[0] + 58} y={j1[1] - 18} text={bi("base", "القاعدة")} size={12.5} tone="gold" d={500} />
      <Axes at={tcp} angle={a3} len={34} labels={["", ""]} tone="danger" d={800} />
      <Text x={tcp[0] + 52} y={tcp[1] - 28} text={bi("tool", "الأداة")} size={12.5} tone="danger" d={800} />
      <Axes at={[430, 208]} len={36} labels={["", ""]} tone="success" d={1100} />
      <Text x={500} y={166} text={bi("object", "الجسم")} size={12.5} tone="success" d={1100} />
    </Svg>
  );
}

// ---------- One point, two descriptions ----------
function TwoDescriptions({ control }: { control: string }) {
  const view = viewTop([54, 236], 16);
  const fromA = control === "a";
  const p = view(shifted);
  const o = view(fromA ? [0, 0, 0] : SHIFT.by);
  const corner: Pt = [p[0], o[1]];
  const values = fromA ? shifted : SHIFT.p;
  const tone = fromA ? "navy" : "gold";
  return (
    <Svg>
      <Frame t={IDENTITY} view={view} len={3.4} labels={[fromA ? null : "x", "y", null]} show={[0, 1]} tone="navy" />
      <Text x={36} y={250} text="A" mono size={14} tone="heading" />
      <Frame t={T_SHIFT} view={view} len={3.4} labels={["x", "y", null]} show={[0, 1]} tone="gold" />
      <Text x={view(SHIFT.by)[0] - 14} y={view(SHIFT.by)[1] + 14} text="B" mono size={14} tone="gold" />
      <Arrow key={`x${control}`} pts={[o, corner]} tone={tone} d={300} width={3} />
      <Arrow key={`y${control}`} pts={[corner, p]} tone={tone} d={900} width={3} />
      <Text x={(o[0] + corner[0]) / 2} y={o[1] + 16} text={String(values[0])} mono size={14} tone={fromA ? "heading" : "gold"} d={500} />
      <Text x={corner[0] + 16} y={(corner[1] + p[1]) / 2} text={String(values[1])} mono size={14} tone={fromA ? "heading" : "gold"} d={1100} />
      <Spot at={p} label="P" tone="danger" />
      <Text x={436} y={92} text={fromA ? bi("measured from A", "مقيسة من A") : bi("measured from B", "مقيسة من B")} size={13} tone={fromA ? "heading" : "gold"} d={400} />
      <Text x={436} y={136} text={`P = ${vec(values)}`} mono size={15} tone={fromA ? "heading" : "gold"} d={1300} />
      <Chip x={436} y={194} text={bi("P has not moved", "P لم تتحرك")} tone="slate" center d={1500} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof frames>>({ "six-numbers": SixNumbers, "cell-frames": CellFrames, "two-descriptions": TwoDescriptions });
