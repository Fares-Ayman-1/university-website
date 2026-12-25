"use client";

import type { choose } from "@/lib/walkthroughs/robotics/lecture-05";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Chip, Svg, Text, Token, type Pt, type Tone } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Bar, Claw, Floor, Pin, dir, useMotion } from "../lecture-02/local";
import { Dial, Rect } from "./local";

// ---------- Who knows the angle? ----------
const LOOPS = {
  dc: { sends: bi("voltage", "جهد"), name: bi("DC motor", "محرك DC"), chip: bi("nobody knows the angle", "لا أحد يعرف الزاوية"), tone: "slate" },
  stepper: { sends: bi("pulses", "نبضات"), name: bi("stepper", "محرك خطوي"), chip: bi("open loop: the angle is assumed", "حلقة مفتوحة: الزاوية مفترضة"), tone: "warn" },
  servo: { sends: bi("target", "الهدف"), name: bi("motor + gears", "محرك + تروس"), chip: bi("closed loop: the angle is measured", "حلقة مغلقة: الزاوية مقيسة"), tone: "success" },
} as const;

function Loops({ control }: { control: string }) {
  const kind = LOOPS[control as keyof typeof LOOPS];
  const t = useMotion(500, 2600, false);
  const stepperT = Math.floor(t * 6) / 6 + Math.min(1 / 6, ((t * 6) % 1) / 2.4);
  const angle = control === "dc" ? 90 - 900 * t : control === "stepper" ? 90 - 90 * Math.min(1, stepperT) : 90 - 90 * Math.min(1, t * 1.5);
  return (
    <Svg>
      <Box x={24} y={76} w={118} h={60} label={bi("controller", "المتحكِّم")} tone="navy" d={0} />
      <Box x={226} y={76} w={128} h={60} label={kind.name} tone="slate" d={150} />
      <Dial c={[478, 106]} r={52} angle={angle} ticks={[0, 90, 180, 270]} tone="gold" />
      <Arrow pts={[[143, 106], [224, 106]]} tone="gold" d={300} dur={400} />
      <Text x={183} y={74} text={kind.sends} size={12} tone="heading" d={400} />
      <Arrow pts={[[355, 106], [424, 106]]} tone="gold" d={500} dur={300} />
      <Text x={478} y={24} text={bi("shaft", "العمود")} size={12} tone="heading" d={300} />
      {control === "servo" ? (
        <>
          <Arrow pts={[[478, 160], [478, 210], [83, 210], [83, 138]]} tone="success" d={900} dur={900} width={2.6} />
          <Text x={280} y={180} text={bi("feedback: the measured angle", "تغذية راجعة: الزاوية المقيسة")} size={12} tone="success" d={1400} />
          <Token pts={[[478, 160], [478, 210], [83, 210], [83, 148]]} d={1900} dur={1500} tone="success" />
        </>
      ) : null}
      <Chip x={280} y={250} text={kind.chip} tone={kind.tone as Tone} center size={12.5} d={900} />
    </Svg>
  );
}

// ---------- Four axes ----------
const PICK = {
  wheels: bi("geared DC motor + PWM", "محرك DC بتروس + PWM"),
  shoulder: bi("servo motor", "محرك سيرفو"),
  gripper: bi("servo, torque limited", "سيرفو بعزم محدود"),
  turret: bi("stepper motor", "محرك خطوي"),
} as const;

function Axes({ control }: { control: string }) {
  const t = useMotion(300, 4200, false);
  const swing = Math.sin(t * Math.PI * 2);
  const tone = (id: keyof typeof PICK, base: Tone): Tone => (control === id ? "gold" : base);
  const drive = control === "wheels" ? 26 * Math.sin(t * Math.PI) : 0;
  const roll = -drive * 3.2;
  const shoulder: Pt = [206 + drive, 134];
  const up = 48 + (control === "shoulder" ? 16 * swing : 0);
  const elbow = dir(shoulder, 96, up);
  const wrist = dir(elbow, 84, up - 62);
  const cam: Pt = [92 + drive, 116];
  const look = control === "turret" ? 34 * (Math.round(swing * 2) / 2) : 0;
  const wheel = (cx: number) => (
    <g key={cx}>
      <circle cx={cx} cy={206} r={26} style={{ fill: "var(--surface)" }} />
      <circle cx={cx} cy={206} r={26} style={{ fill: control === "wheels" ? "var(--gold)" : "var(--slate)" }} />
      <path d={[0, 60, 120].map((a) => `M${dir([cx, 206], 19, a + roll).join(",")} L${dir([cx, 206], 19, a + 180 + roll).join(",")}`).join(" ")} style={{ stroke: "var(--surface)", strokeWidth: 3 }} />
      <circle cx={cx} cy={206} r={6} style={{ fill: "var(--heading)" }} />
    </g>
  );
  return (
    <Svg>
      <Floor x={30} y={232} w={500} />
      <Rect x={54 + drive} y={150} w={226} h={44} r={9} fill="var(--slate)" />
      {[104 + drive, 230 + drive].map(wheel)}
      <Bar a={[cam[0], 150]} b={cam} t={9} tone={tone("turret", "outline")} />
      <Bar a={dir(cam, 16, 180 + look)} b={dir(cam, 20, look)} t={26} tone={tone("turret", "navy")} />
      <circle cx={dir(cam, 29, look)[0]} cy={dir(cam, 29, look)[1]} r={6} style={{ fill: "var(--heading)" }} />
      <Bar a={elbow} b={wrist} t={13} tone="outline" />
      <Bar a={shoulder} b={elbow} t={17} tone="outline" />
      <Pin at={elbow} r={9} tone="outline" />
      <Pin at={shoulder} r={16} tone={tone("shoulder", "navy")} />
      <Claw at={wrist} angle={up - 62} open={control === "gripper" ? 0.5 + 0.5 * swing : 0.7} size={1.5} tone={tone("gripper", "navy")} />
      <Text x={424} y={164} text={PICK[control as keyof typeof PICK]} size={14} tone="gold" d={300} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof choose>>({ loops: Loops, axes: Axes });
