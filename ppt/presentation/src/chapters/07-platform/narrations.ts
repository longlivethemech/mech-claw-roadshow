import type { Narration } from "../../registry/types";

/**
 * Single source of truth for step count + audio synthesis.
 * Length === max step index used in Platform.tsx + 1.
 */
export const narrations: Narration[] = [
  "对用户来说，它是和自己一起长大的硅基伙伴。",
  "对产业来说，它是面向具身智能的低成本持续学习平台。",
  "这条路走通后，具身智能可以从少数实验室走进真实生活，在高频、低成本、可恢复的互动里持续积累能力。",
  "生活不是背景，而是智能萌芽的地方。",
];
