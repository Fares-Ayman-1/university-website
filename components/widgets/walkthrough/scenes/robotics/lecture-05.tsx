"use client";

import dynamic from "next/dynamic";
import type { all } from "@/lib/walkthroughs/robotics/lecture-05";
import type { IdsOf } from "@/lib/widgets/walkthrough";
import type { SceneProps } from "../../scene-set";

/** One lazy chunk per walkthrough in Robotics · Lecture 5, keyed by walkthrough id. */
export const loaders = {
  "rob5-actuators": dynamic(() => import("./lecture-05/actuators").then((m) => m.Scene)),
  "rob5-dc": dynamic(() => import("./lecture-05/dc").then((m) => m.Scene)),
  "rob5-gears": dynamic(() => import("./lecture-05/gears").then((m) => m.Scene)),
  "rob5-stepper": dynamic(() => import("./lecture-05/stepper").then((m) => m.Scene)),
  "rob5-servo": dynamic(() => import("./lecture-05/servo").then((m) => m.Scene)),
  "rob5-pwm": dynamic(() => import("./lecture-05/pwm").then((m) => m.Scene)),
  "rob5-choose": dynamic(() => import("./lecture-05/choose").then((m) => m.Scene)),
} satisfies Record<IdsOf<typeof all>, React.ComponentType<SceneProps>>;
