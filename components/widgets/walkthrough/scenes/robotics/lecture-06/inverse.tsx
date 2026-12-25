"use client";

import type { inverseWalk } from "@/lib/walkthroughs/robotics/lecture-06";
import { IDENTITY, INV, SHIFT, T_INV, apply, cells, inverse, invOrigin, shifted, vec, wrongLanding, type V3 } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Chip, Svg, Text, Token, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { useMotion } from "../lecture-02/local";
import { Stroke } from "../lecture-04/local";
import { Frame, Matrix, Spot, viewTop } from "./local";

// ---------- The formula, on example 4 ----------
function Formula() {
  const t = useMotion(1200, 1700);
  const cw = 52;
  const rh = 32;
  const T = cells(T_INV);
  const I = cells(inverse(T_INV));
  const x2 = 322;
  const y = 76;
  const blocks = [{ r: 0, c: 0, rs: 3, cs: 3, tone: "slate" as const }, { r: 0, c: 3, rs: 3, tone: "gold" as const }];
  // the entries of R travel from where they sit in T to their transposed place in T⁻¹
  const at = (r: number, c: number): Pt => [x2 + (c + 0.5) * cw, y + (r + 0.5) * rh];
  const blank = I.map((row, r) => row.map((v, c) => (r < 3 ? "" : c < 3 ? "0" : v)));
  return (
    <Svg>
      <Text x={26 + 2 * cw} y={36} text="T" mono size={17} tone="heading" d={0} />
      <Matrix x={26} y={y} rows={T} cw={cw} rh={rh} size={11.5} blocks={blocks} d={0} />
      <Arrow pts={[[246, y + 2 * rh], [304, y + 2 * rh]]} tone="gold" d={500} width={3} />
      <Text x={x2 + 2 * cw} y={36} text="T⁻¹" mono size={17} tone="gold" d={500} />
      <Matrix x={x2} y={y} rows={blank} cw={cw} rh={rh} size={11.5} blocks={blocks} d={500} />
      {T.slice(0, 3).map((row, r) =>
        row.slice(0, 3).map((v, c) => {
          const a = at(r, c);
          const b = at(c, r);
          return <Text key={`${r}${c}`} x={a[0] + (b[0] - a[0]) * t} y={a[1] + (b[1] - a[1]) * t} text={v} mono size={11.5} tone={r === c ? "heading" : "slate"} />;
        }),
      )}
      {I.slice(0, 3).map((row, r) => (
        <Text key={r} x={x2 + 3.5 * cw} y={y + (r + 0.5) * rh} text={row[3]} mono size={11.5} tone="gold" d={3000 + r * 200} />
      ))}
      <Text x={x2 + 1.5 * cw} y={232} text="Rᵀ" mono size={16} tone="slate" d={1200} />
      <Text x={x2 + 3.5 * cw} y={232} text="−RᵀP" mono size={16} tone="gold" d={3000} />
      <Text x={26 + 1.5 * cw} y={232} text="R" mono size={16} tone="slate" d={200} />
      <Text x={26 + 3.5 * cw} y={232} text="P" mono size={16} tone="gold" d={200} />
    </Svg>
  );
}

// ---------- Why negating P is not enough ----------
function Why({ control }: { control: string }) {
  const s = 36;
  const o: Pt = [92, 190];
  const view = viewTop(o, s);
  const right = control === "right";
  const walk: V3 = right ? invOrigin : [-INV.p[0], -INV.p[1], 0];
  const b = view(INV.p);
  const corner = view(apply(T_INV, [walk[0], 0, 0]));
  const end = right ? o : view(wrongLanding);
  const tone = right ? "success" : "danger";
  return (
    <Svg>
      <Frame t={IDENTITY} view={view} len={1.5} labels={["x", "y", null]} show={[0, 1]} tone="navy" />
      <Text x={o[0] - 18} y={o[1] + 14} text="A" mono size={15} tone="heading" />
      <Frame t={T_INV} view={view} len={1.5} labels={["x′", "y′", null]} show={[0, 1]} tone="gold" />
      <Text x={b[0] + 12} y={b[1] + 16} text="B" mono size={15} tone="gold" />
      <Arrow key={`1${control}`} pts={[b, corner]} tone={tone} d={400} dur={900} width={3} />
      <Arrow key={`2${control}`} pts={[corner, end]} tone={tone} d={1400} dur={600} width={3} />
      <Spot at={o} tone="navy" r={5} />
      <Spot at={b} tone="gold" r={5} />
      <Text x={440} y={60} text={bi("walk along B's axes", "السير على محاور B")} size={13} tone="heading" d={300} />
      <Text x={440} y={106} text={vec(walk)} mono size={15} tone={tone} d={600} />
      <Chip x={440} y={164} text={right ? bi("lands on A", "يصل إلى A") : bi("misses A", "يخطئ A")} tone={tone} size={13} center d={2100} />
    </Svg>
  );
}

// ---------- There and back ----------
function RoundTrip() {
  const y = 128;
  const top: Pt[] = [[150, y - 34], [150, 52], [410, 52], [410, y - 36]];
  const low: Pt[] = [[410, y + 34], [410, 208], [150, 208], [150, y + 36]];
  return (
    <Svg>
      <Box x={66} y={y - 32} w={168} h={64} label={bi("in frame B", "في الإطار B")} tone="gold" size={12.5} />
      <Box x={326} y={y - 32} w={168} h={64} label={bi("in frame A", "في الإطار A")} tone="navy" size={12.5} />
      <Arrow pts={top} tone="gold" d={300} dur={800} width={2.6} />
      <Arrow pts={low} tone="slate" d={1700} dur={800} width={2.6} />
      <Token pts={top} d={500} dur={1200} tone="gold" />
      <Token pts={low} d={1900} dur={1200} tone="navy" />
      <Chip x={280} y={52} text="T" tone="gold" size={15} w={56} center d={400} />
      <Chip x={280} y={208} text="T⁻¹" tone="slate" size={15} w={64} center d={1800} />
      <Text x={138} y={y + 48} text={vec(SHIFT.p)} mono size={13} tone="gold" anchor="end" d={200} />
      <Text x={422} y={y + 48} text={vec(shifted)} mono size={13} tone="heading" anchor="start" d={1500} />
      <Text x={280} y={250} text="T · T⁻¹ = I" mono size={17} tone="heading" d={3000} />
      <Stroke pts={[[238, y], [322, y]]} tone="faint" width={1.4} dashed d={0} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof inverseWalk>>({ formula: Formula, why: Why, "round-trip": RoundTrip });
