import type { Narration } from "../../registry/types";

/**
 * Single source of truth for step count + audio synthesis.
 * Length === max step index used in ChildMachine.tsx + 1.
 */
export const narrations: Narration[] = [
  "图灵在 1950 年提出 Child Machine，给了一个很直接的提示：",
  "智能不一定要成人出厂。先制造一个可以被教育的机器，再让它在环境、反馈和时间里长大。",
  "智械宝贝把这个思路带进具身智能时代：用户不是工程师，但可以是训练员。",
  "一次，别挡路。",
  "一次，先充电。",
  "一次，拿不动就求助。",
  "都不只是普通命令，而是一个可教学片段。",
];
