import type { ChapterDef } from "./types";
import CostDataTrap from "../chapters/01-cost-data-trap/CostDataTrap";
import { narrations as costDataTrapNarrations } from "../chapters/01-cost-data-trap/narrations";
import DailyEntry from "../chapters/02-daily-entry/DailyEntry";
import { narrations as dailyEntryNarrations } from "../chapters/02-daily-entry/narrations";
import ChildMachineV3 from "../chapters/03-child-machine-v3/ChildMachineV3";
import { narrations as childMachineV3Narrations } from "../chapters/03-child-machine-v3/narrations";
import ThreeBodiesV3 from "../chapters/04-three-bodies-v3/ThreeBodiesV3";
import { narrations as threeBodiesV3Narrations } from "../chapters/04-three-bodies-v3/narrations";
import LearnWithYou from "../chapters/05-learn-with-you/LearnWithYou";
import { narrations as learnWithYouNarrations } from "../chapters/05-learn-with-you/narrations";
import PlatformClose from "../chapters/06-platform-close/PlatformClose";
import { narrations as platformCloseNarrations } from "../chapters/06-platform-close/narrations";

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
    id: "cost-data-trap",
    title: "成本 / 数据困局",
    narrations: costDataTrapNarrations,
    Component: CostDataTrap,
  },
  {
    id: "daily-entry",
    title: "低成本身体进入日常",
    narrations: dailyEntryNarrations,
    Component: DailyEntry,
  },
  {
    id: "child-machine-v3",
    title: "Child Machine",
    narrations: childMachineV3Narrations,
    Component: ChildMachineV3,
  },
  {
    id: "three-bodies-v3",
    title: "三端共存的身体",
    narrations: threeBodiesV3Narrations,
    Component: ThreeBodiesV3,
  },
  {
    id: "learn-with-you",
    title: "成长为世界经验",
    narrations: learnWithYouNarrations,
    Component: LearnWithYou,
  },
  {
    id: "platform-close",
    title: "低成本持续学习平台",
    narrations: platformCloseNarrations,
    Component: PlatformClose,
  },
];
