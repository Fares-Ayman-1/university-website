import type { WalkthroughDef } from "@/lib/widgets/walkthrough";
import * as db01 from "./databases/lecture-01";
import * as se01 from "./software-engineering/lecture-01";
import * as se02 from "./software-engineering/lecture-02";
import * as se03 from "./software-engineering/lecture-03";
import * as se04 from "./software-engineering/lecture-04";
import * as ip01 from "./image-processing/lecture-01";
import * as ip02 from "./image-processing/lecture-02";
import * as ip03 from "./image-processing/lecture-03";
import * as ip04 from "./image-processing/lecture-04";
import * as ip05 from "./image-processing/lecture-05";
import * as ai01 from "./artificial-intelligence/lecture-01";
import * as ai02 from "./artificial-intelligence/lecture-02";
import * as ai03 from "./artificial-intelligence/lecture-03";
import * as ai04 from "./artificial-intelligence/lecture-04";
import * as ai05 from "./artificial-intelligence/lecture-05";
import * as rob01 from "./robotics/lecture-01";
import * as rob02 from "./robotics/lecture-02";
import * as rob03 from "./robotics/lecture-03";
import * as rob04 from "./robotics/lecture-04";
import * as rob05 from "./robotics/lecture-05";
import * as rob06 from "./robotics/lecture-06";
import * as rob07 from "./robotics/lecture-07";

/*
 * Every walkthrough, by id. Each lecture module exports its walkthroughs as `all`; its scene
 * loaders go in components/widgets/walkthrough/scenes/<subject>/lecture-NN.tsx, spread into
 * components/widgets/walkthrough/scenes.tsx (TypeScript enforces that every id has scenes).
 */
const ALL = [...db01.all, ...se01.all, ...se02.all, ...se03.all, ...se04.all, ...ip01.all, ...ip02.all, ...ip03.all, ...ip04.all, ...ip05.all, ...ai01.all, ...ai02.all, ...ai03.all, ...ai04.all, ...ai05.all, ...rob01.all, ...rob02.all, ...rob03.all, ...rob04.all, ...rob05.all, ...rob06.all, ...rob07.all] as const;

export type WalkthroughId = (typeof ALL)[number]["id"];

export const WALKTHROUGHS: Readonly<Record<string, WalkthroughDef>> = Object.fromEntries(ALL.map((def) => [def.id, def]));

if (Object.keys(WALKTHROUGHS).length !== ALL.length) {
  const ids = ALL.map((d) => d.id);
  throw new Error(`lib/walkthroughs: duplicate walkthrough ids: ${ids.filter((id, i) => ids.indexOf(id) !== i).join(", ")}`);
}
