"use client";

import type { parameters } from "@/lib/walkthroughs/robotics/lecture-07";
import { MOVES } from "@/lib/widgets/rob-lecture-07";
import { IDENTITY, apply, mul, rot, trans, type V3 } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Box, Fade, Text } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Bar, useMotion } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { Frame, past, view3 } from "../lecture-06/local";
import { AxisLine, Barrel, Sheet, XYZ } from "./local";

const Z: V3 = [0, 0, 1];
const KEYS = ["theta", "d", "a", "alpha"] as const;

// ---------- The four moves ----------
function Moves({ control }: { control: string }) {
  const t = useMotion(400, 1700);
  const k = KEYS.indexOf(control as (typeof KEYS)[number]);
  const amount = (i: number) => (i < k ? 1 : i === k ? t : 0);
  const th = MOVES.theta * amount(0);
  const d = MOVES.d * amount(1);
  const a = MOVES.a * amount(2);
  const al = MOVES.alpha * amount(3);
  const view = view3([140, 200], 100);
  const turned = rot("z", th);
  const lifted = mul(turned, trans(0, 0, d));
  const moved = mul(lifted, trans(a, 0, 0));
  const now = mul(moved, rot("x", al));
  const arc = (make: (deg: number) => V3, to: number) => Array.from({ length: 13 }, (_, i) => view(make((to * i) / 12)));
  const thetaArc = arc((g) => apply(rot("z", g), [0.5, 0, 0]), th);
  const alphaArc = arc((g) => apply(mul(moved, rot("x", g)), [0, 0, 0.5]), al);
  const up = view([0, 0, d]);
  const end = view(apply(now, [0, 0, 0]));
  const names = [bi("turn about z", "دوران حول z"), bi("slide along z", "انزلاق على z"), bi("slide along x", "انزلاق على x"), bi("turn about x", "دوران حول x")];
  return (
    <Sheet>
      <AxisLine view={view} at={[0, 0, 0]} dir={Z} back={0.45} fwd={1.7} />
      <g style={{ opacity: 0.45 }}>
        <Frame t={IDENTITY} view={view} len={0.85} labels={["xᵢ₋₁", null, null]} tones={XYZ} show={[0, 2]} size={13} />
      </g>
      {k >= 1 ? <Stroke pts={[view([0, 0, 0]), up]} tone="gold" width={5} opacity={0.75} /> : null}
      {k >= 2 ? <Stroke pts={[up, end]} tone="gold" width={5} opacity={0.75} /> : null}
      {k === 0 ? <Stroke pts={thetaArc} tone="gold" width={3} /> : null}
      {k === 3 ? <Stroke pts={alphaArc} tone="gold" width={3} /> : null}
      {k === 3 ? (
        <g style={{ opacity: 0.4 }}>
          <Frame t={moved} view={view} len={0.8} labels={[null, null, null]} tones={XYZ} show={[2]} />
        </g>
      ) : null}
      <Frame t={now} view={view} len={0.8} labels={[k === 0 || k >= 2 ? "xᵢ" : "x", null, k === 0 ? "zᵢ₋₁" : k === 3 ? "zᵢ" : "z"]} nudge={[null, null, k === 0 ? [24, 12] : k === 1 ? [14, 12] : null]} tones={XYZ} show={[0, 2]} width={3.4} size={14} />
      <Dot at={end} r={5} tone="navy" />
      {k === 0 ? <Text x={past(view([0, 0, 0]), thetaArc[7], 16)[0]} y={past(view([0, 0, 0]), thetaArc[7], 16)[1]} text="θ" mono size={16} tone="gold" d={1200} /> : null}
      {k === 1 ? <Text x={up[0] - 18} y={(up[1] + 200) / 2} text="d" mono size={16} tone="gold" d={900} /> : null}
      {k === 2 ? <Text x={(up[0] + end[0]) / 2} y={(up[1] + end[1]) / 2 + 20} text="a" mono size={16} tone="gold" d={900} /> : null}
      {k === 3 ? <Text x={past(end, alphaArc[6], 16)[0]} y={past(end, alphaArc[6], 16)[1]} text="α" mono size={16} tone="gold" d={1200} /> : null}
      {names.map((n, i) => (
        <Fade key={i} d={150 + i * 90}>
          <Box x={376} y={30 + i * 58} w={40} h={44} r={8} label={["θ", "d", "a", "α"][i]} tone={i === k ? "gold" : i < k ? "slate" : "outline"} size={16} mono />
          <Text x={428} y={44 + i * 58} text={n} anchor="start" size={12.5} tone={i === k ? "heading" : "muted"} />
        </Fade>
      ))}
    </Sheet>
  );
}

// ---------- Which one varies ----------
function Variable({ control }: { control: string }) {
  const t = useMotion(500, 3800, false);
  const swing = Math.sin(t * Math.PI * 2.5);
  const rev = control === "revolute";
  const theta = rev ? 60 + 40 * swing : 60;
  const d = rev ? 0.55 : 0.75 + 0.4 * swing;
  const view = view3([130, 208], 104);
  const a = 1.25;
  const T = mul(rot("z", theta), trans(0, 0, d), trans(a, 0, 0));
  const top: V3 = [0, 0, d];
  const tip = apply(T, [0, 0, 0]);
  const cells = [
    { n: "θ", v: `${Math.round(theta)}°`, on: rev },
    { n: "d", v: d.toFixed(2), on: !rev },
    { n: "a", v: "1.25", on: false },
    { n: "α", v: "0°", on: false },
  ];
  return (
    <Sheet>
      <AxisLine view={view} at={[0, 0, 0]} dir={Z} back={0.4} fwd={1.7} />
      <Barrel view={view} at={[0, 0, 0.1]} h={0.5} r={24} tone="slate" />
      <Bar a={view([0, 0, 0.36])} b={view(top)} t={13} tone="outline" />
      <Bar a={view(top)} b={view(tip)} t={15} tone="gold" />
      <Barrel view={view} at={top} h={0.22} r={13} tone="outline" />
      <Barrel view={view} at={tip} h={0.22} r={11} tone="outline" />
      <Frame t={trans(0, 0, 0)} view={view} len={1.55} labels={[null, null, "z"]} nudge={[null, null, [14, 12]]} tones={XYZ} show={[2]} width={2} size={14} />
      {cells.map((c, i) => (
        <g key={c.n}>
          <Box x={332 + i * 54} y={66} w={54} h={34} r={0} label={c.n} tone="navy" size={15} mono />
          <Box x={332 + i * 54} y={100} w={54} h={40} r={0} label={c.v} tone={c.on ? "gold" : "outline"} size={13.5} mono />
          <Text x={359 + i * 54} y={160} text={c.on ? bi("varies", "يتغير") : bi("fixed", "ثابت")} size={11.5} tone={c.on ? "gold" : "muted"} />
        </g>
      ))}
      <Text x={440} y={222} text={rev ? bi("joint variable: θ", "متغير المفصل: θ") : bi("joint variable: d", "متغير المفصل: d")} size={14} tone="gold" d={400} />
    </Sheet>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof parameters>>({ moves: Moves, variable: Variable });
