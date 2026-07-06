import type { ChapterDef } from "./types";
import CostWall from "../chapters/01-cost-wall/CostWall";
import { narrations as costWallNarrations } from "../chapters/01-cost-wall/narrations";
import Cleanroom from "../chapters/02-cleanroom/Cleanroom";
import { narrations as cleanroomNarrations } from "../chapters/02-cleanroom/narrations";
import CostLoop from "../chapters/03-cost-loop/CostLoop";
import { narrations as costLoopNarrations } from "../chapters/03-cost-loop/narrations";
import NewPath from "../chapters/04-new-path/NewPath";
import { narrations as newPathNarrations } from "../chapters/04-new-path/narrations";
import ChildMachine from "../chapters/05-child-machine/ChildMachine";
import { narrations as childMachineNarrations } from "../chapters/05-child-machine/narrations";
import ThreeBodies from "../chapters/06-three-bodies/ThreeBodies";
import { narrations as threeBodiesNarrations } from "../chapters/06-three-bodies/narrations";
import Platform from "../chapters/07-platform/Platform";
import { narrations as platformNarrations } from "../chapters/07-platform/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — there is no `totalSteps` to maintain
 * separately. This guarantees the audio synthesis pipeline, the runtime
 * stepper, and the chapter `.tsx` switch on `step` cannot drift apart.
 *
 * Visual styling (color, fonts) comes entirely from the active theme —
 * chapters never hard-code palette / font names. See THEMES.md.
 */
export const CHAPTERS: ChapterDef[] = [
  {
    id: "cost-wall",
    title: "具身智能卡在成本结构上",
    narrations: costWallNarrations,
    Component: CostWall,
  },
  {
    id: "cleanroom",
    title: "无尘房里的精密仪器",
    narrations: cleanroomNarrations,
    Component: Cleanroom,
  },
  {
    id: "cost-loop",
    title: "贵，所以少；少，所以更贵",
    narrations: costLoopNarrations,
    Component: CostLoop,
  },
  {
    id: "new-path",
    title: "智械宝贝换一条路",
    narrations: newPathNarrations,
    Component: NewPath,
  },
  {
    id: "child-machine",
    title: "机器可以被教育着长大",
    narrations: childMachineNarrations,
    Component: ChildMachine,
  },
  {
    id: "three-bodies",
    title: "三端共存的身体",
    narrations: threeBodiesNarrations,
    Component: ThreeBodies,
  },
  {
    id: "platform",
    title: "低成本持续学习平台",
    narrations: platformNarrations,
    Component: Platform,
  },
];
