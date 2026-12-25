"use client";

import type { gears } from "@/lib/walkthroughs/robotics/lecture-05";
import { GEAR_FACTS, PAIR, TRAIN, gearAngles } from "@/lib/widgets/rob-lecture-05";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Chip, Fade, Svg, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Arrow2, Bar, Poly, dir, useMotion } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { Gear, Rect, Turning } from "./local";

// ---------- Lever ----------
function Lever() {
  const t = useMotion(700, 2200);
  const c: Pt = [176, 150];
  const tilt = 9 - 18 * t;
  const left = dir(c, 110, 180 + tilt);
  const right = dir(c, 330, tilt);
  const rock = dir(left, 24, 90 + tilt);
  return (
    <Svg>
      <Poly pts={[[c[0], c[1] + 5], [c[0] - 22, c[1] + 46], [c[0] + 22, c[1] + 46]]} tone="navy" />
      <Bar a={left} b={right} t={9} tone="slate" />
      <ellipse cx={rock[0]} cy={rock[1]} rx={31} ry={22} style={{ fill: "var(--gold)" }} />
      <Text x={rock[0]} y={rock[1]} text="3F" mono size={13} tone="heading" />
      <Arrow2 a={[left[0] - 40, left[1] + 4]} b={[left[0] - 40, left[1] - 40]} tone="success" width={3} />
      <Arrow2 a={[right[0] - 8, right[1] - 62]} b={[right[0] - 8, right[1] - 9]} tone="gold" width={3.5} />
      <Text x={right[0] - 24} y={right[1] - 40} text="F" mono size={14} tone="gold" />
      <Arrow pts={[[c[0] - 108, 216], [c[0] - 3, 216]]} tone="muted" both d={300} />
      <Arrow pts={[[c[0] + 3, 216], [c[0] + 326, 216]]} tone="muted" both d={300} />
      <Text x={c[0] - 55} y={232} text="L" mono size={13} tone="heading" d={400} />
      <Text x={c[0] + 165} y={232} text="3L" mono size={13} tone="heading" d={400} />
      <Text x={280} y={264} text="3F × L = F × 3L" mono size={14} tone="gold" d={1500} />
    </Svg>
  );
}

// ---------- A pair ----------
function Pair() {
  const t = useMotion(500, 4200, false);
  const m = 3.1;
  const [ra, rb] = PAIR.map((n) => (n * m) / 2);
  const a: Pt = [70, 132];
  const b: Pt = [a[0] + ra + rb, 132];
  const [pa, pb] = gearAngles(PAIR, 90 + 540 * t);
  return (
    <Svg>
      <Gear c={a} n={PAIR[0]} r={ra} angle={pa} tone="gold" />
      <Gear c={b} n={PAIR[1]} r={rb} angle={pb} tone="slate" />
      <Dot at={dir(a, ra * 0.6, pa)} r={4} tone="navy" />
      <Dot at={dir(b, rb * 0.72, pb - 180)} r={6} tone="gold" />
      <Turning c={a} r={ra + 13} from={50} to={130} d={300} />
      <Turning c={b} r={rb + 12} from={118} to={62} d={300} tone="slate" />
      <Text x={a[0]} y={204} text={bi(`driver: ${PAIR[0]}`, `القائد: ${PAIR[0]}`)} size={12} tone="heading" d={200} />
      <Text x={b[0]} y={250} text={bi(`driven: ${PAIR[1]}`, `المُدار: ${PAIR[1]}`)} size={12} tone="heading" d={200} />
      <Text x={440} y={52} text={`${PAIR[1]} / ${PAIR[0]} = ${GEAR_FACTS.pair}`} mono size={18} tone="gold" d={900} />
      <Chip x={440} y={112} text={bi(`speed ÷ ${GEAR_FACTS.pair}`, `السرعة ÷ ${GEAR_FACTS.pair}`)} tone="slate" size={13} w={150} center d={1200} />
      <Chip x={440} y={166} text={bi(`torque × ${GEAR_FACTS.pair}`, `العزم × ${GEAR_FACTS.pair}`)} tone="gold" size={13} w={150} center d={1500} />
      <Text x={440} y={212} text={bi("less a little friction", "ينقص منه الاحتكاك قليلًا")} size={11} tone="muted" d={1700} />
    </Svg>
  );
}

// ---------- The train of slide 22 ----------
function Train() {
  const t = useMotion(500, 5200, false);
  const m = 4.6;
  const cy = 130;
  const radii = TRAIN.map((n) => (n * m) / 2);
  let x = 41;
  const centres = radii.map((r) => {
    x += r;
    const c: Pt = [x, cy];
    x += r;
    return c;
  });
  const angles = gearAngles(TRAIN, 90 + 360 * t);
  return (
    <Svg>
      {TRAIN.map((n, i) => {
        const ends = i === 0 || i === TRAIN.length - 1;
        const r = radii[i];
        const ccw = i % 2 === 0;
        return (
          <g key={i}>
            <Gear c={centres[i]} n={n} r={r} angle={angles[i]} tone={ends ? "gold" : "outline"} hub={i === 0 || i === 3 ? 4 : 6} />
            {r > 30 ? <Dot at={dir(centres[i], r * 0.68, angles[i])} r={4.5} tone={ends ? "navy" : "gold"} /> : null}
            <Turning c={centres[i]} r={r + 12} from={ccw ? 62 : 118} to={ccw ? 118 : 62} tone={ends ? "gold" : "slate"} />
            <Text x={centres[i][0]} y={r > 30 ? cy + 20 : cy + 36} text={String(n)} mono size={14} tone="heading" />
          </g>
        );
      })}
      <Text x={centres[0][0]} y={196} text={bi("driver", "القائد")} size={12} tone="gold" d={200} />
      <Text x={centres[4][0]} y={214} text={bi("driven", "المُدار")} size={12} tone="gold" d={200} />
      <Fade d={600}>
        <Stroke pts={[[centres[1][0] - 40, 230], [centres[1][0] - 40, 238], [centres[3][0] + 18, 238], [centres[3][0] + 18, 230]]} tone="muted" width={1.6} />
      </Fade>
      <Text x={centres[2][0] - 20} y={252} text={bi("idlers: their teeth cancel", "تروس وسيطة: تُختصر أسنانها")} size={12} tone="muted" d={700} />
      <Text x={centres[4][0] + 20} y={34} text={`24 / 8 = ${GEAR_FACTS.train}:1`} mono size={14} tone="gold" d={1200} />
    </Svg>
  );
}

// ---------- Backlash ----------
function Backlash({ control }: { control: string }) {
  const t = useMotion(500, 3800, false);
  const gap = control === "loose" ? 34 : 5;
  const tooth = 62;
  // the driver goes right by 36, then back left by 36 + 46
  const goRight = Math.min(1, t / 0.32);
  const goLeft = Math.min(1, Math.max(0, (t - 0.42) / 0.5));
  const driver = 36 * goRight - 82 * goLeft;
  const driven = goLeft === 0 ? driver - gap / 2 : Math.min(36 - gap / 2, driver + gap / 2);
  const mid = 184;
  const xd = mid + driver;
  const xn = mid + driven;
  const half = tooth / 2;
  const slot = half + gap / 2;
  const side = (s: number): Pt[] => [
    [xn + s * slot, 190],
    [xn + s * (slot + 8), 110],
    [xn + s * (slot + 48), 110],
    [xn + s * (slot + 56), 190],
  ];
  const crossing = goLeft > 0 && driver - driven > -gap / 2 + 0.5;
  return (
    <Svg>
      <Rect x={xn - 120} y={186} w={240} h={40} r={6} fill="var(--slate)" />
      <Poly pts={side(-1)} tone="slate" />
      <Poly pts={side(1)} tone="slate" />
      <Rect x={xd - 96} y={20} w={192} h={48} r={6} fill="var(--gold)" />
      <Poly pts={[[xd - half - 12, 68], [xd - half - 1.4, 176], [xd + half + 1.4, 176], [xd + half + 12, 68]]} tone="gold" />
      <Text x={xd} y={36} text={bi("driver", "القائد")} size={12} tone="heading" />
      <Text x={xn} y={244} text={bi("driven", "المُدار")} size={12} tone="heading" />
      {goLeft > 0 && goLeft < 1 ? <Arrow2 a={[xd - 104, 44]} b={[xd - 140, 44]} tone="gold" width={3} /> : null}
      <Text x={458} y={76} text={bi("lost motion", "حركة ضائعة")} size={13} tone="heading" d={300} />
      <Fade d={300}>
        <Rect x={458 - gap / 2} y={112} w={gap} h={34} fill={crossing ? "var(--danger)" : "var(--muted)"} />
        <Stroke pts={[[458 - gap / 2, 104], [458 - gap / 2, 154]]} tone="navy" width={2} />
        <Stroke pts={[[458 + gap / 2, 104], [458 + gap / 2, 154]]} tone="navy" width={2} />
      </Fade>
      <Chip x={458} y={194} text={control === "loose" ? bi("the driven gear waits", "الترس المُدار ينتظر") : bi("more friction and wear", "احتكاك وتآكل أكبر")} tone={control === "loose" ? "danger" : "warn"} center d={700} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof gears>>({ lever: Lever, pair: Pair, train: Train, backlash: Backlash });
