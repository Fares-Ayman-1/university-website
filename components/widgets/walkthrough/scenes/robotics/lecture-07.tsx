"use client";

import dynamic from "next/dynamic";
import type { all } from "@/lib/walkthroughs/robotics/lecture-07";
import type { IdsOf } from "@/lib/widgets/walkthrough";
import type { SceneProps } from "../../scene-set";

/** One lazy chunk per walkthrough in Robotics · Lectures 7 & 8, keyed by walkthrough id. */
export const loaders = {
  "rob7-fkp": dynamic(() => import("./lecture-07/fkp").then((m) => m.Scene)),
  "rob7-frames": dynamic(() => import("./lecture-07/frames").then((m) => m.Scene)),
  "rob7-parameters": dynamic(() => import("./lecture-07/parameters").then((m) => m.Scene)),
  "rob7-matrix": dynamic(() => import("./lecture-07/matrix").then((m) => m.Scene)),
  "rob7-planar": dynamic(() => import("./lecture-07/planar").then((m) => m.Scene)),
  "rob7-arms": dynamic(() => import("./lecture-07/arms").then((m) => m.Scene)),
} satisfies Record<IdsOf<typeof all>, React.ComponentType<SceneProps>>;
