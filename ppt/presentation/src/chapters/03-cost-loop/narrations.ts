import type { Narration } from "../../registry/types";

/**
 * Single source of truth for step count + audio synthesis.
 * Length === max step index used in CostLoop.tsx + 1.
 */
export const narrations: Narration[] = [
  "成本和数据，形成一个死循环。",
  "因为贵，所以机器少。",
  "因为机器少，所以真实数据少。",
  "数据少，泛化能力上不去。",
  "泛化能力上不去，又只能继续依赖昂贵设备和固定环境。",
];
