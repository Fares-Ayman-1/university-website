"use client";

import type { pwm } from "@/lib/walkthroughs/robotics/lecture-05";
import { PWM, PWM_FACTS, SUPPLY, effective, round } from "@/lib/widgets/rob-lecture-05";
import type { PanelIdOf } from "@/lib/widgets/walkthrough";
import { bi } from "../../../../types";
import { Arrow, Fade, Svg, Text, type Pt } from "../../../primitives";
import { sceneSet } from "../../../scene-set";
import { useMotion } from "../lecture-02/local";
import { Stroke } from "../lecture-04/local";
import { MotorFace, Rect } from "./local";

// ---------- Duty cycle ----------
function Duty({ control }: { control: string }) {
  const duty = Number(control) / 100;
  const t = useMotion(400, 4200, false);
  const [x0, top, base] = [56, 62, 190];
  const period = 72;
  const cycles = 4;
  const h = base - top;
  const volts = round(effective(duty, SUPPLY), 1);
  const avg = base - duty * h;
  const pts: Pt[] = [[x0, base]];
  for (let k = 0; k < cycles; k++) {
    const x = x0 + k * period;
    pts.push([x, top], [x + duty * period, top], [x + duty * period, base], [x + period, base]);
  }
  return (
    <Svg>
      {Array.from({ length: cycles }, (_, k) => (
        <Rect key={k} x={x0 + k * period} y={top} w={duty * period} h={h} fill="var(--slate)" opacity={0.22} />
      ))}
      <Stroke pts={[[x0, base], [x0 + cycles * period + 14, base]]} tone="faint" width={1.4} />
      <Arrow pts={pts} tone="slate" head={false} d={200} dur={1100} width={2.6} />
      <Text x={x0 - 10} y={top} text={`${SUPPLY} V`} mono size={12} tone="muted" anchor="end" />
      <Text x={x0 - 10} y={base} text="0" mono size={12} tone="muted" anchor="end" />
      <Fade d={1100}>
        <Stroke pts={[[x0, avg], [x0 + cycles * period + 14, avg]]} tone="gold" width={3.4} dashed />
      </Fade>
      <Arrow pts={[[x0, 212], [x0 + period, 212]]} both d={500} />
      <Text x={x0 + period / 2} y={228} text={bi("one cycle", "دورة واحدة")} size={11.5} tone="muted" d={600} />
      <Text x={x0 + 2.6 * period} y={26} text={bi(`on for ${control}% of the time`, `يعمل ${control}% من الزمن`)} size={12.5} tone="heading" d={300} />
      <MotorFace c={[460, 118]} r={50} angle={90 - duty * 1800 * t} />
      <Text x={460} y={204} text={`${control}% × ${SUPPLY} V = ${volts} V`} mono size={14} tone="gold" d={1100} />
      <Text x={460} y={230} text={bi("average voltage at the motor", "متوسط الجهد عند المحرك")} size={11.5} tone="muted" d={1200} />
    </Svg>
  );
}

// ---------- On-time ----------
function OnTime() {
  const [x0, wide, top, base] = [84, 400, 64, 176];
  const on = (PWM_FACTS.duty / 100) * wide;
  const avg = base - (PWM.want / PWM.supply) * (base - top);
  return (
    <Svg>
      <Fade d={300}>
        <Rect x={x0} y={top} w={on} h={base - top} fill="var(--slate)" opacity={0.22} />
      </Fade>
      <Arrow pts={[[x0, base], [x0, top], [x0 + on, top], [x0 + on, base], [x0 + wide, base], [x0 + wide, top]]} tone="slate" head={false} d={100} dur={1000} width={2.8} />
      <Text x={x0 - 10} y={top} text={`${PWM.supply} V`} mono size={12} tone="muted" anchor="end" />
      <Text x={x0 - 10} y={base} text="0" mono size={12} tone="muted" anchor="end" />
      <Fade d={1100}>
        <Stroke pts={[[x0, avg], [x0 + wide, avg]]} tone="gold" width={3.2} dashed />
      </Fade>
      <Text x={x0 + wide + 10} y={avg} text={`${PWM.want} V`} mono size={13} tone="gold" anchor="start" d={1100} />
      <Arrow pts={[[x0, 196], [x0 + on, 196]]} tone="gold" both d={1300} />
      <Text x={x0 + on / 2} y={212} text={bi(`on ${PWM_FACTS.on} µs`, `يعمل ${PWM_FACTS.on} µs`)} size={13} tone="gold" d={1400} />
      <Arrow pts={[[x0, 246], [x0 + wide, 246]]} both d={700} />
      <Text x={x0 + wide - 70} y={262} text={`${PWM_FACTS.period} µs`} mono size={12.5} tone="heading" d={800} />
      <Text x={x0 + wide / 2} y={32} text={`${PWM.want} / ${PWM.supply} = ${PWM_FACTS.duty}%`} mono size={16} tone="gold" d={900} />
    </Svg>
  );
}

export const Scene = sceneSet<PanelIdOf<typeof pwm>>({ duty: Duty, "on-time": OnTime });
