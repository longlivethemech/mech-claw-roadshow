import type { Narration } from "../../registry/types";

/**
 * Single source of truth for step count + audio synthesis.
 * Length === max step index used in CostWall.tsx + 1.
 */
export const narrations: Narration[] = [
  "今天的具身智能，卡在一个现实问题上：越接近真实世界，就越贵、越慢、越难规模化。",
  "机器人贵、数据慢、训练长，三件事叠在一起，真实数据就越来越少。",
  "一进真实空间，试错成本立刻变高：机器会摔，环境会变，人也可能受伤。",
  "所以问题不是某家公司跑得慢，而是成本结构还没被打穿。",
];
