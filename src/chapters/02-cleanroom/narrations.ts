import type { Narration } from "../../registry/types";

/**
 * Single source of truth for step count + audio synthesis.
 * Length === max step index used in Cleanroom.tsx + 1.
 */
export const narrations: Narration[] = [
  "所以很多具身智能，更像是在无尘房里做精密仪器。",
  "设备昂贵，环境受控，需要工程师长期调试。",
  "最后调出来的能力，离普通人的家和日常生活仍然很远。",
];
