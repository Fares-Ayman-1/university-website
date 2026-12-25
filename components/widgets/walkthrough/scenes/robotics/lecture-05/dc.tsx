"use client";

import type { dc } from "@/lib/walkthroughs/robotics/lecture-05";
import { DC, DC_FACTS, torque } from "@/lib/widgets/rob-lecture-05";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Box, Chip, Curve, Fade, In, Svg, Text, plotAt, type PlotBox, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import w from "../../../../Walkthrough.module.css";
import { Arrow2, Bar, dir, useMotion } from "../lecture-02/local";
import { Callout, Dot, Stroke, Wedge } from "../lecture-04/local";
import { MotorFace, Rect, Turning } from "./local";

/** The stator: two curved permanent magnets, N on the left and S on the right. */
function Magnets({ c, r0 = 84, r1 = 112 }: { c: Pt; r0?: number; r1?: number }) {
  return (
    <>
      <Wedge cx={c[0]} cy={c[1]} r0={r0} r1={r1} a0={122} a1={238} fill="var(--danger)" opacity={0.85} />
      <Wedge cx={c[0]} cy={c[1]} r0={r0} r1={r1} a0={-58} a1={58} fill="var(--slate)" />
      {(["N", "S"] as const).map((p, i) => (
        <text key={p} x={c[0] + (i ? 1 : -1) * ((r0 + r1) / 2)} y={c[1]} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={700} style={{ fill: "#fff" }}>
          {p}
        </text>
      ))}
    </>
  );
}

/** A wire seen end on: a dot for current towards you, a cross for current away. */
function Wire({ at, out, r = 11, plain }: { at: Pt; out?: boolean; r?: number; plain?: boolean }) {
  const s = r * 0.45;
  return (
    <>
      <circle cx={at[0]} cy={at[1]} r={r} style={{ fill: "var(--gold)", stroke: "var(--surface)", strokeWidth: 1.5 }} />
      {plain ? null : out ? (
        <circle cx={at[0]} cy={at[1]} r={3.4} style={{ fill: "#101b2d" }} />
      ) : (
        <path d={`M${(at[0] - s).toFixed(2)},${(at[1] - s).toFixed(2)} l${2 * s},${2 * s} m0,${-2 * s} l${-2 * s},${2 * s}`} style={{ stroke: "#101b2d", strokeWidth: 2.4, strokeLinecap: "round" }} />
      )}
    </>
  );
}

/** Two half rings that turn with the winding at `angle`, between two fixed brushes. */
function Commutator({ c, angle, r = 20 }: { c: Pt; angle: number; r?: number }) {
  return (
    <>
      {[0, 180].map((k) => (
        <Wedge key={k} cx={c[0]} cy={c[1]} r0={r - 8} r1={r} a0={-angle + k - 82} a1={-angle + k + 82} fill={k ? "var(--slate)" : "var(--heading)"} stroke="none" />
      ))}
      <Rect x={c[0] - r - 15} y={c[1] - 6} w={13} h={12} r={2} fill="var(--muted)" />
      <Rect x={c[0] + r + 2} y={c[1] - 6} w={13} h={12} r={2} fill="var(--muted)" />
    </>
  );
}

// ---------- Parts ----------
function Parts() {
  const c: Pt = [190, 140];
  return (
    <Svg>
      <In d={0}>
        <Magnets c={c} />
      </In>
      <In d={250}>
        <circle cx={c[0]} cy={c[1]} r={76} className={w.under} />
        <circle cx={c[0]} cy={c[1]} r={76} className={`${w.shape} ${w.outline}`} />
        {[30, 90, 150, 210, 270, 330].map((a) => (
          <Wire key={a} at={dir(c, 60, a)} r={9} plain />
        ))}
      </In>
      <In d={500}>
        <Commutator c={c} angle={20} r={26} />
        <circle cx={c[0]} cy={c[1]} r={9} style={{ fill: "var(--surface)", stroke: "var(--heading)", strokeWidth: 3 }} />
      </In>
      <Callout from={dir(c, 100, 44)} to={[344, 34]} text={bi("stator: permanent magnets", "العضو الثابت: مغانط دائمة")} tone="heading" d={150} />
      <Callout from={dir(c, 60, 30)} to={[344, 84]} text={bi("rotor winding", "ملف العضو الدوّار")} tone="heading" d={350} />
      <Callout from={[c[0] + 40, c[1]]} to={[344, 134]} text={bi("brush: stands still", "فرشاة: ثابتة")} tone="heading" d={600} />
      <Callout from={dir(c, 23, -50)} to={[344, 184]} text={bi("commutator: turns with the rotor", "المبدِّل: يدور مع العضو الدوّار")} tone="heading" d={700} />
      <Callout from={dir(c, 8, -80)} to={[344, 234]} text={bi("shaft", "العمود")} tone="heading" d={800} />
    </Svg>
  );
}

// ---------- Commutation ----------
function Commutation({ control }: { control: string }) {
  const c: Pt = [190, 140];
  const s = control === "reversed" ? -1 : 1;
  const t = useMotion(500, 5200, false);
  const angle = 20 * s + 540 * s * t;
  const sides = [angle, angle + 180].map((a) => {
    const at = dir(c, 56, a);
    const right = at[0] > c[0];
    return { at, out: right === s > 0, up: right === s > 0 };
  });
  return (
    <Svg>
      <Magnets c={c} />
      {[-44, -22, 22, 44].map((dy) => (
        <Arrow2 key={dy} a={[c[0] - 64, c[1] + dy]} b={[c[0] + 66, c[1] + dy]} tone="faint" width={1.3} />
      ))}
      <Stroke pts={[sides[0].at, sides[1].at]} tone="gold" width={4} opacity={0.5} />
      <Commutator c={c} angle={angle} />
      {sides.map((q, i) => (
        <g key={i}>
          <Arrow2 a={q.at} b={[q.at[0], q.at[1] + (q.up ? -38 : 38)]} tone="success" width={3} />
          <Wire at={q.at} out={q.out} />
        </g>
      ))}
      <Turning c={c} r={122} from={s > 0 ? 62 : 118} to={s > 0 ? 118 : 62} />
      <Text x={440} y={40} text={bi("field: N to S", "المجال: من N إلى S")} size={12} tone="muted" d={100} />
      <In d={200}>
        <Wire at={[352, 92]} out />
        <Text x={372} y={92} text={bi("current towards you", "تيار نحوك")} size={12} anchor="start" />
        <Wire at={[352, 142]} />
        <Text x={372} y={142} text={bi("current away from you", "تيار مبتعد عنك")} size={12} anchor="start" />
        <Arrow2 a={[352, 206]} b={[352, 178]} tone="success" width={3} />
        <Text x={372} y={192} text={bi("push on the wire", "الدفع على السلك")} size={12} anchor="start" />
      </In>
      <Chip x={440} y={246} text={s > 0 ? bi("turns counter-clockwise", "يدور عكس عقارب الساعة") : bi("turns clockwise", "يدور مع عقارب الساعة")} tone="gold" center d={400} />
    </Svg>
  );
}

// ---------- Torque ----------
const PLOT: PlotBox = { x: 62, y: 44, w: 214, h: 172, domain: [0, 12], range: [0, 0.6] };

function Torque() {
  const a = plotAt(PLOT, DC.amps, DC_FACTS.torque);
  const twice = torque(DC.kt, DC.amps * 2);
  const b = plotAt(PLOT, DC.amps * 2, twice);
  const base = PLOT.y + PLOT.h;
  return (
    <Svg>
      <Curve box={PLOT} points={[[0, 0], [12, twice]]} axes yLabel={bi("torque (N·m)", "العزم (N·m)")} d={0} />
      {[a, b].map((p, i) => (
        <Fade key={i} d={1100 + i * 500}>
          <Stroke pts={[[PLOT.x, p[1]], p, [p[0], base]]} tone="faint" width={1.3} dashed />
          <Dot at={p} r={5.5} tone="gold" />
          <Text x={p[0]} y={base + 12} text={String(DC.amps * (i + 1))} mono size={11} tone="heading" />
          <Text x={PLOT.x - 7} y={p[1]} text={(DC_FACTS.torque * (i + 1)).toFixed(2)} mono size={11} tone="heading" anchor="end" />
        </Fade>
      ))}
      <Text x={PLOT.x + PLOT.w / 2} y={base + 32} text={bi("current i (A)", "التيار i (A)")} size={11} tone="muted" d={200} />
      <Text x={436} y={40} text="τm = Kt · i" mono size={17} tone="gold" d={400} />
      <Text x={436} y={82} text={`${DC.kt} × ${DC.amps} = ${DC_FACTS.torque} N·m`} mono size={13} tone="heading" d={1100} />
      <Stroke pts={[[340, 106], [532, 106]]} tone="faint" width={1.2} d={1300} />
      <Text x={436} y={130} text={`${DC.rpm} × 2π / 60 = ${DC_FACTS.omega} rad/s`} mono size={12} d={1400} />
      <Text x={436} y={160} text="P = τ · ω" mono size={15} tone="gold" d={1600} />
      <Text x={436} y={192} text={`${DC_FACTS.torque} × ${DC_FACTS.omega} = ${DC_FACTS.power} W`} mono size={13} tone="heading" d={1800} />
    </Svg>
  );
}

// ---------- Load ----------
const LOADS = {
  free: { speed: 0.95, current: 0.08, turns: 5, weight: 0 },
  loaded: { speed: 0.66, current: 0.46, turns: 3, weight: 34 },
  stall: { speed: 0, current: 1, turns: 0, weight: 62 },
} as const;

function Load({ control }: { control: string }) {
  const load = LOADS[control as keyof typeof LOADS];
  const t = useMotion(300, 3600, false);
  const grow = useMotion(200, 900);
  const c: Pt = [120, 96];
  const lift = load.turns * 9 * t;
  const bars = [
    { label: bi("speed", "السرعة"), v: load.speed, fill: "var(--slate)" },
    { label: bi("current", "التيار"), v: load.current, fill: "var(--gold)" },
    { label: bi("torque", "العزم"), v: load.current, fill: "var(--gold)" },
  ];
  return (
    <Svg>
      <MotorFace c={c} r={58} angle={90 - load.turns * 360 * t} tone={control === "stall" ? "danger" : "navy"} />
      {load.weight ? (
        <>
          <Bar a={[c[0] + 34, c[1]]} b={[c[0] + 34, 204 - lift]} t={3} tone="outline" />
          <Box x={c[0] + 34 - load.weight / 2} y={204 - lift} w={load.weight} h={load.weight * 0.72} r={5} tone="slate" />
        </>
      ) : null}
      {bars.map((b, i) => (
        <g key={i}>
          <Text x={312} y={56 + i * 62} text={b.label} size={12.5} tone="heading" anchor="end" />
          <Rect x={326} y={48 + i * 62} w={200} h={24} r={6} fill="var(--border-strong)" opacity={0.35} />
          <Rect x={326} y={48 + i * 62} w={200 * b.v * grow} h={24} r={6} fill={b.fill} />
        </g>
      ))}
      <Chip
        x={426}
        y={244}
        text={control === "free" ? bi("only its own friction", "احتكاكه فقط") : control === "loaded" ? bi("slower, more current", "أبطأ وتيار أكبر") : bi("no motion, all heat", "لا حركة، حرارة فقط")}
        tone={control === "stall" ? "danger" : "slate"}
        center
        d={700}
      />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof dc>>({ parts: Parts, commutation: Commutation, torque: Torque, load: Load });
