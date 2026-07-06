import type { Narration } from "../../registry/types";

/**
 * Single source of truth for step count + audio synthesis.
 * Length === max step index used in CostWall.tsx + 1.
 */
export const narrations: Narration[] = [
  "今天的具身智能，卡在一个很现实的问题上：越想接近真实世界，就越贵、越慢、越难规模化。",
  "机器人本身贵。",
  "数据采集慢。",
  "训练周期长。",
  "进入真实空间以后，试错成本会急剧变高。",
  "机器会摔。",
  "环境会变。",
  "人也可能受伤。",
  "这不是某家公司跑得慢，而是这条路的成本结构还没被打穿。",
];
