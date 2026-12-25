"use client";

import type { arms } from "@/lib/walkthroughs/robotics/lecture-07";
import { arm3R, armRPP, armRRP, chain } from "@/lib/widgets/rob-lecture-07";
import { apply, origin, type Mat4 } from "@/lib/widgets/rob-lecture-06";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Table, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Bar, Pin, arcPts, dir, track, useMotion } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { Frame, view3, viewTop } from "../lecture-06/local";
import { Barrel, Sheet, XYZ } from "./local";

const COLS = ["i", "θ", "α", "a", "d"] as const;
const SUB = "₀₁₂₃";

/** The D-H table with the joint variables in gold, and the hand's position under it. */
function Result({ rows, vars, lines }: { rows: readonly (readonly string[])[]; vars: readonly number[]; lines: readonly string[] }) {
  return (
    <>
      <Table x={312} y={26} cols={COLS} rows={rows} cw={[30, 54, 54, 48, 50]} rh={31} size={13.5} d={300} stagger={260} cell={(r, c) => (c === vars[r] ? "gold" : c === 0 ? "slate" : undefined)} />
      <Text x={430} y={172} text={bi("position of the hand", "موضع اليد")} size={12} tone="muted" d={1400} />
      {lines.map((l, i) => (
        <Text key={l} x={430} y={212 + i * 22} text={l} mono size={12.5} tone="heading" d={1600 + i * 200} />
      ))}
    </>
  );
}

function Frames({ T, view, len, nudge = [] }: { T: readonly Mat4[]; view: ReturnType<typeof view3>; len: number; nudge?: readonly (readonly (Pt | null)[])[] }) {
  return (
    <>
      {T.map((m, i) => (
        <Frame key={i} t={m} view={view} len={len} labels={[`x${SUB[i]}`, null, `z${SUB[i]}`]} nudge={nudge[i]} tones={XYZ} show={[0, 2]} width={2.6} size={12.5} />
      ))}
    </>
  );
}

// ---------- 3R ----------
function RRR() {
  const t = useMotion(500, 4200, false);
  const q = [track([90, 90, 62, 62, 78], t), track([0, 34, 34, 34, 40], t), track([0, 0, 0, -52, -40], t)];
  const T = chain(arm3R(0.8, 1, 0.8, q[0], q[1], q[2]));
  const view = view3([62, 226], 100);
  const p = T.map((m) => view(origin(m)));
  return (
    <Sheet>
      <Barrel view={view} at={[0, 0, 0.05]} h={0.24} r={24} tone="slate" />
      <Bar a={p[0]} b={p[1]} t={16} />
      <Bar a={p[1]} b={p[2]} t={14} />
      <Bar a={p[2]} b={p[3]} t={12} />
      <Pin at={p[1]} r={8} />
      <Pin at={p[2]} r={7} />
      <Frames T={T} view={view} len={0.42} nudge={[[null, null, [20, 8]], [], [null, null, [-4, -10]]]} />
      <Result
        rows={[["1", "θ₁", "90°", "0", "a₁"], ["2", "θ₂", "0", "a₂", "0"], ["3", "θ₃", "0", "a₃", "0"]]}
        vars={[1, 1, 1]}
        lines={["x = C₁(a₂C₂ + a₃C₂₃)", "y = S₁(a₂C₂ + a₃C₂₃)", "z = a₁ + a₂S₂ + a₃S₂₃"]}
      />
    </Sheet>
  );
}

// ---------- RPP ----------
function RPP() {
  const t = useMotion(500, 4200, false);
  const th = track([0, 34, 34, 34, 18], t);
  const d2 = track([0.35, 0.35, 0.75, 0.75, 0.7], t);
  const d3 = track([0.8, 0.8, 0.8, 1.35, 1.25], t);
  const T = chain(armRPP(0.6, d2, d3, th));
  const view = view3([88, 228], 100);
  const p = T.map((m) => view(origin(m)));
  const sleeve = view(apply(T[2], [0, 0, 0.5]));
  return (
    <Sheet>
      <Barrel view={view} at={[0, 0, 0.05]} h={0.24} r={24} tone="slate" />
      <Bar a={p[0]} b={p[1]} t={21} />
      <Bar a={p[1]} b={p[2]} t={12} tone="outline" />
      <Bar a={p[2]} b={p[3]} t={9} tone="outline" />
      <Bar a={p[2]} b={sleeve} t={18} />
      <Frames T={T} view={view} len={0.4} nudge={[[null, null, [22, 8]], [[-4, 0], null, [18, 10]], [[-4, 0], null, [-6, -19]]]} />
      <Result
        rows={[["1", "θ₁", "0", "0", "d₁"], ["2", "0", "−90°", "0", "d₂"], ["3", "0", "0", "0", "d₃"]]}
        vars={[1, 4, 4]}
        lines={["x = −d₃S₁", "y = d₃C₁", "z = d₁ + d₂"]}
      />
    </Sheet>
  );
}

// ---------- RRP ----------
function RRP() {
  const t = useMotion(500, 4200, false);
  const t1 = track([30, 48, 48, 48, 42], t);
  const link = track([10, 10, -40, -40, -28], t);
  const d3 = track([84, 84, 84, 124, 118], t);
  const T = chain(armRRP(104, t1, link + 90, d3));
  const view = viewTop([48, 206], 1);
  const p = T.map((m) => view(origin(m)));
  const heading = t1 + link;
  return (
    <Sheet>
      <Bar a={p[0]} b={p[1]} t={17} />
      <Bar a={p[1]} b={p[3]} t={8} tone="outline" />
      <Bar a={p[1]} b={dir(p[1], 62, heading)} t={17} />
      <Pin at={p[0]} r={8} />
      <Pin at={p[1]} r={8} />
      <Stroke pts={[p[1], dir(p[1], 50, t1)]} tone="danger" width={1.8} dashed />
      <Text x={dir(p[1], 62, t1)[0]} y={dir(p[1], 62, t1)[1]} text="x₁" size={12.5} tone="danger" />
      <Stroke pts={arcPts(p[1], 27, t1, t1 + link + 90)} tone="gold" width={2.4} />
      <Text x={dir(p[1], 42, t1 + (link + 90) / 2)[0]} y={dir(p[1], 42, t1 + (link + 90) / 2)[1]} text="θ₂" size={13} tone="gold" />
      <Frame t={T[0]} view={view} len={46} labels={["x₀", null, null]} tones={XYZ} show={[0, 2]} width={2.6} size={12.5} />
      <Frame t={T[2]} view={view} len={46} labels={["x₂", null, null]} tones={XYZ} show={[0]} width={2.6} size={12.5} />
      <Frame t={T[3]} view={view} len={34} labels={["x₃", null, "z₃"]} tones={XYZ} show={[0, 2]} width={2.6} size={12.5} />
      <Dot at={p[3]} r={4.5} tone="navy" />
      <Text x={150} y={250} text={bi("seen from above", "منظر علوي")} size={11.5} tone="muted" />
      <Result
        rows={[["1", "θ₁", "0", "L₁", "0"], ["2", "θ₂", "90°", "0", "0"], ["3", "0", "0", "0", "d₃"]]}
        vars={[1, 1, 4]}
        lines={["x = L₁C₁ + d₃S₁₂", "y = L₁S₁ − d₃C₁₂", "z = 0"]}
      />
    </Sheet>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof arms>>({ rrr: RRR, rpp: RPP, rrp: RRP });
