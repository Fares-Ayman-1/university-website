"use client";

import type { matrix } from "@/lib/walkthroughs/robotics/lecture-07";
import { READ, T_READ, armRPP, chain } from "@/lib/widgets/rob-lecture-07";
import { cells, num, origin, type V3 } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Chip, Text } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Bar } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { Frame, Matrix, view3 } from "../lecture-06/local";
import { AxisLine, Barrel, Sheet, XYZ } from "./local";

// ---------- Built from four moves ----------
function Build() {
  const parts = [
    { t: "Rot(z, θ)", tone: "slate" as const },
    { t: "Trans(0,0,d)", tone: "gold" as const },
    { t: "Trans(a,0,0)", tone: "gold" as const },
    { t: "Rot(x, α)", tone: "slate" as const },
  ];
  const cw = 84;
  return (
    <Sheet>
      {parts.map((p, i) => (
        <g key={p.t}>
          <Box x={18 + i * 134} y={16} w={122} h={36} r={9} label={p.t} tone={p.tone} size={13.5} mono d={200 + i * 260} />
          {i < 3 ? <Text x={146 + i * 134} y={34} text="·" mono size={18} tone="muted" d={300 + i * 260} /> : null}
        </g>
      ))}
      <Arrow pts={[[280, 60], [280, 88]]} tone="gold" d={1300} width={3} />
      <Matrix
        x={112}
        y={100}
        cw={cw}
        rh={40}
        size={15}
        rows={[["Cθ", "−SθCα", "SθSα", "a·Cθ"], ["Sθ", "CθCα", "−CθSα", "a·Sθ"], ["0", "Sα", "Cα", "d"], ["0", "0", "0", "1"]]}
        blocks={[{ r: 0, c: 0, rs: 3, cs: 3, tone: "slate" }, { r: 0, c: 3, rs: 3, tone: "gold" }]}
        d={1600}
      />
    </Sheet>
  );
}

// ---------- Reading the result ----------
function Read({ control }: { control: string }) {
  const view = view3([116, 226], 78);
  const T = chain(armRPP(READ.d1, READ.d2, READ.d3, READ.t1));
  const [o1, o2, o3] = [1, 2, 3].map((i) => origin(T[i])) as [V3, V3, V3];
  const pos = control === "position";
  const at = view(o3);
  const foot = view([o3[0], o3[1], 0]);
  const corner = view([o3[0], 0, 0]);
  return (
    <Sheet>
      <AxisLine view={view} at={[0, 0, 0]} dir={[0, 0, 1]} back={0.2} fwd={1.7} />
      <Bar a={view([0, 0, 0])} b={view(o1)} t={20} tone="slate" />
      <Bar a={view(o1)} b={view(o2)} t={13} tone="outline" />
      <Bar a={view(o2)} b={at} t={13} tone="outline" />
      <Barrel view={view} at={o2} h={0.24} r={14} tone="slate" />
      <Frame t={T[0]} view={view} len={0.7} labels={["x₀", "y₀", null]} tones={XYZ} show={[0, 1]} width={2.4} size={12} />
      {pos ? (
        <>
          <Stroke pts={[view([0, 0, 0]), corner, foot, at]} tone="gold" width={2.4} dashed d={500} />
          <Dot at={at} r={7} tone="gold" />
          <Text x={foot[0] + 26} y={(foot[1] + at[1]) / 2} text={num(o3[2])} mono size={12.5} tone="gold" d={800} />
        </>
      ) : (
        <Frame t={T[3]} view={view} len={0.62} labels={[null, null, "z₃"]} tones={XYZ} show={[2]} width={4} size={14} d={300} />
      )}
      <Text x={436} y={36} text="⁰T₃" mono size={17} tone="heading" />
      <Matrix key={control} x={338} y={58} rows={cells(T_READ, 3)} cw={[52, 38, 48, 56]} rh={32} size={13} blocks={[pos ? { r: 0, c: 3, rs: 3, tone: "gold" } : { r: 0, c: 2, rs: 3, tone: "slate" }]} tone={(r, c) => (r < 3 && c === (pos ? 3 : 2) ? (pos ? "gold" : "slate") : "muted")} />
      <Chip x={436} y={224} text={pos ? bi("where the hand is", "أين اليد") : bi("which way it reaches", "إلى أين تمتد")} tone={pos ? "gold" : "slate"} size={13} w={180} center d={500} />
    </Sheet>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof matrix>>({ build: Build, read: Read });
