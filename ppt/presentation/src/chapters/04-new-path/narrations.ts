import type { Narration } from "../../registry/types";

/**
 * Single source of truth for step count + audio synthesis.
 * Length === max step index used in NewPath.tsx + 1.
 */
export const narrations: Narration[] = [
  "智械宝贝想换一条路。",
  "我们不从昂贵的大型机器人开始，也不假装一开始就解决所有现实世界问题。",
  "我们从小型、低成本、高频使用、可恢复的机器身体开始，把它放进普通人的日常生活。",
  "在这条路上，家不是展示场景，而是真实世界学习发生的地方。",
];
