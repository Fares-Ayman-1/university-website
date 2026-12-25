"use client";

import type { actuators } from "@/lib/walkthroughs/robotics/lecture-05";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Box, Chip, Fade, Svg, Text } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { Bar, Claw, Floor, useMotion } from "../lecture-02/local";
import { Dot, Stroke } from "../lecture-04/local";
import { MotorFace, Rect, Turning } from "./local";

// ---------- Effector or actuator ----------
function EffectorActuator() {
  const t = useMotion(500, 2600, false);
  const grip = Math.min(1, t * 2.2);
  const rod = 402 + 26 * grip;
  return (
    <Svg>
      <Text x={130} y={24} text={bi("Drive wheel, seen from the front", "عجلة قيادة من الأمام")} size={12} tone="heading" d={0} />
      <Floor x={30} y={196} w={210} d={100} />
      {/* the tyre, edge on: its tread runs past as it turns */}
      <Rect x={62} y={76} w={36} h={120} r={9} fill="var(--gold)" />
      {Array.from({ length: 7 }, (_, k) => {
        const y = 80 + ((k * 18 + t * 126) % 112);
        return <Stroke key={k} pts={[[66, y], [94, y]]} tone="navy" width={2} opacity={0.55} />;
      })}
      <Bar a={[99, 136]} b={[134, 136]} t={9} tone="outline" />
      <Box x={134} y={110} w={92} h={52} label={bi("motor", "محرك")} tone="navy" d={150} />
      <Chip x={80} y={240} text={bi("effector", "مؤثِّر")} tone="gold" center d={700} />
      <Chip x={180} y={240} text={bi("actuator", "مشغِّل")} tone="navy" center d={900} />

      <Text x={416} y={24} text={bi("Gripper", "قابض")} size={12} tone="heading" d={0} />
      <Box x={306} y={114} w={92} h={44} label={bi("cylinder", "أسطوانة")} tone="navy" d={150} />
      <Bar a={[399, 136]} b={[rod, 136]} t={8} tone="outline" />
      <Claw at={[rod + 4, 136]} angle={0} open={1 - grip} size={2} grip={14} tone="gold" />
      <Rect x={rod + 14} y={126} w={26} h={20} r={3} fill="var(--slate)" opacity={grip > 0.95 ? 1 : 0.55} />
      <Chip x={352} y={240} text={bi("actuator", "مشغِّل")} tone="navy" center d={900} />
      <Chip x={466} y={240} text={bi("effector", "مؤثِّر")} tone="gold" center d={700} />
    </Svg>
  );
}

// ---------- Three energy sources ----------
const FLUID = {
  pneumatic: { label: bi("air pressure", "ضغط الهواء"), chip: bi("fast, two positions", "سريع، موضعان") },
  hydraulic: { label: bi("fluid pressure", "ضغط السائل"), chip: bi("very large force", "قوة كبيرة جدًا") },
} as const;

function EnergySource({ control }: { control: string }) {
  const t = useMotion(500, 2200);
  if (control === "electric") {
    return (
      <Svg>
        <Arrow pts={[[70, 108], [206, 108]]} tone="gold" d={200} dur={500} />
        <Arrow pts={[[206, 168], [70, 168]]} tone="gold" d={500} dur={500} />
        <Text x={128} y={84} text={bi("current", "تيار")} size={12} tone="heading" d={200} />
        <MotorFace c={[262, 138]} r={62} angle={90 - 720 * t} />
        <Turning c={[262, 138]} r={78} from={140} to={40} d={700} />
        <Text x={410} y={122} text={bi("the shaft turns", "يدور العمود")} size={13} tone="heading" d={800} />
        <Chip x={280} y={250} text={bi("easy to control precisely", "سهل التحكم بدقة")} tone="slate" center d={1100} />
      </Svg>
    );
  }
  const kind = FLUID[control as keyof typeof FLUID];
  const air = control === "pneumatic";
  const px = 124 + 116 * t;
  const rodEnd = px + 196;
  return (
    <Svg>
      <Rect x={90} y={96} w={px - 90} h={80} fill={air ? "var(--gold)" : "var(--slate)"} opacity={air ? 0.16 : 0.7} />
      {air
        ? Array.from({ length: 14 }, (_, k) => {
            const u = (k * 0.7549) % 1;
            const v = (k * 0.5698) % 1;
            return <Dot key={k} at={[Math.round(98 + u * (px - 110)), Math.round(106 + v * 60)]} r={3} tone="gold" />;
          })
        : null}
      <Stroke pts={[[310, 96], [90, 96], [90, 176], [310, 176]]} tone="navy" width={4} />
      <Stroke pts={[[310, 96], [310, 124]]} tone="navy" width={4} />
      <Stroke pts={[[310, 176], [310, 148]]} tone="navy" width={4} />
      <Bar a={[px + 6, 136]} b={[rodEnd, 136]} t={12} tone="outline" />
      <Rect x={px - 5} y={99} w={13} h={74} r={3} fill="var(--heading)" />
      <Rect x={rodEnd} y={104} w={64} h={64} r={6} fill="var(--gold)" />
      <Fade d={300}>
        <Stroke pts={[[104, 178], [104, 222]]} tone="faint" width={10} cap="butt" />
      </Fade>
      <Arrow pts={[[104, 226], [104, 184]]} tone="gold" d={300} dur={400} />
      <Text x={104} y={242} text={kind.label} size={12} tone="heading" d={300} />
      <Text x={200} y={62} text={bi("piston in a cylinder", "مكبس داخل أسطوانة")} size={12} tone="muted" d={100} />
      <Text x={rodEnd + 32} y={72} text={bi("load", "الحمل")} size={12} tone="heading" />
      <Chip x={380} y={244} text={kind.chip} tone="slate" center d={1200} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof actuators>>({ "effector-actuator": EffectorActuator, "energy-source": EnergySource });
