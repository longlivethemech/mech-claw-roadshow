import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import ChildMachine from "../chapters/02-child-machine/ChildMachine";
import { narrations as childMachineNarrations } from "../chapters/02-child-machine/narrations";
import DigimonStructure from "../chapters/03-digimon-structure/DigimonStructure";
import { narrations as digimonStructureNarrations } from "../chapters/03-digimon-structure/narrations";
import ProductDefinition from "../chapters/04-product-definition/ProductDefinition";
import { narrations as productDefinitionNarrations } from "../chapters/04-product-definition/narrations";
import FirstUsers from "../chapters/05-first-users/FirstUsers";
import { narrations as firstUsersNarrations } from "../chapters/05-first-users/narrations";
import MarketLandscape from "../chapters/06-market-landscape/MarketLandscape";
import { narrations as marketLandscapeNarrations } from "../chapters/06-market-landscape/narrations";
import ThreeForms from "../chapters/06-three-forms/ThreeForms";
import { narrations as threeFormsNarrations } from "../chapters/06-three-forms/narrations";
import WhyNowV2 from "../chapters/07-why-now-v2/WhyNowV2";
import { narrations as whyNowV2Narrations } from "../chapters/07-why-now-v2/narrations";
import NorthstarV2 from "../chapters/08-northstar-v2/NorthstarV2";
import { narrations as northstarV2Narrations } from "../chapters/08-northstar-v2/narrations";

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
    id: "coldopen",
    title: "开场·能力代管",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "child-machine",
    title: "Child Machine",
    narrations: childMachineNarrations,
    Component: ChildMachine,
  },
  {
    id: "digimon-structure",
    title: "共同经历",
    narrations: digimonStructureNarrations,
    Component: DigimonStructure,
  },
  {
    id: "product-definition",
    title: "产品定义",
    narrations: productDefinitionNarrations,
    Component: ProductDefinition,
  },
  {
    id: "first-users",
    title: "第一批用户",
    narrations: firstUsersNarrations,
    Component: FirstUsers,
  },
  {
    id: "market-landscape",
    title: "市场参照",
    narrations: marketLandscapeNarrations,
    Component: MarketLandscape,
  },
  {
    id: "three-forms",
    title: "三端一体",
    narrations: threeFormsNarrations,
    Component: ThreeForms,
  },
  {
    id: "why-now-v2",
    title: "为什么现在",
    narrations: whyNowV2Narrations,
    Component: WhyNowV2,
  },
  {
    id: "northstar-v2",
    title: "北极星",
    narrations: northstarV2Narrations,
    Component: NorthstarV2,
  },
];
