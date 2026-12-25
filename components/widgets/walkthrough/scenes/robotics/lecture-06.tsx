"use client";

import dynamic from "next/dynamic";
import type { all } from "@/lib/walkthroughs/robotics/lecture-06";
import type { IdsOf } from "@/lib/widgets/walkthrough";
import type { SceneProps } from "../../scene-set";

/** One lazy chunk per walkthrough in Robotics · Lecture 6, keyed by walkthrough id. */
export const loaders = {
  "rob6-kinematics": dynamic(() => import("./lecture-06/kinematics").then((m) => m.Scene)),
  "rob6-frames": dynamic(() => import("./lecture-06/frames").then((m) => m.Scene)),
  "rob6-rotation": dynamic(() => import("./lecture-06/rotation").then((m) => m.Scene)),
  "rob6-homogeneous": dynamic(() => import("./lecture-06/homogeneous").then((m) => m.Scene)),
  "rob6-inverse": dynamic(() => import("./lecture-06/inverse").then((m) => m.Scene)),
} satisfies Record<IdsOf<typeof all>, React.ComponentType<SceneProps>>;
