import type { ChapterStepProps } from "../../registry/types";
import "./CostLoop.css";

/*
 * Chapter 03 — cost-loop · 贵，所以少；少，所以更贵
 *
 * 一张持续存在的循环图：四个节点 + 四段弧。
 *   step 0  命题登场，虚线幽灵环画出
 *   step 1  弧① 贵 → 机器少
 *   step 2  弧② 机器少 → 数据少
 *   step 3  弧③ 数据少 → 泛化差
 *   step 4  弧④ 闭环回到"贵"，整环锁死 + 判断落地
 */

const NODES = [
  { id: "expensive", label: "贵", sub: "设备昂贵", x: 500, y: 128 },
  { id: "few", label: "机器少", sub: "装机量上不去", x: 812, y: 430 },
  { id: "no-data", label: "数据少", sub: "真实数据稀缺", x: 500, y: 732 },
  { id: "no-gen", label: "泛化差", sub: "只会固定环境", x: 188, y: 430 },
];

/* 四段弧：沿 r=312 的圆顺时针 */
const ARCS = [
  "M 500 128 A 312 312 0 0 1 812 430",
  "M 812 430 A 312 312 0 0 1 500 732",
  "M 500 732 A 312 312 0 0 1 188 430",
  "M 188 430 A 312 312 0 0 1 500 128",
];

const CHAIN = [
  { cause: "因为贵", effect: "所以机器少" },
  { cause: "因为机器少", effect: "所以真实数据少" },
  { cause: "数据少", effect: "泛化能力上不去" },
  { cause: "泛化差", effect: "又只能依赖昂贵设备" },
];

export default function CostLoop({ step }: ChapterStepProps) {
  const locked = step >= 4;

  return (
    <div className="cl-scene scene-pad">
      <div className="cl-body">
        {/* ─── 左：命题 / 因果链 / 判决 ─── */}
        <div className="cl-copy">
          <div className="kicker cl-rise">成本 × 数据 · The Dead Loop</div>

          {step === 0 && (
            <h1 className="cl-open-h">
              <span className="cl-rise" style={{ animationDelay: "260ms" }}>
                机器少，
              </span>
              <span className="cl-rise cl-open-em" style={{ animationDelay: "620ms" }}>
                真实数据就少。
              </span>
            </h1>
          )}

          {step >= 1 && (
            <div className="cl-chain">
              {CHAIN.map((c, i) => {
                const shown = step >= i + 1;
                if (!shown) return null;
                const active = step === i + 1 || (locked && i === 3);
                return (
                  <div
                    key={c.cause}
                    className={`cl-chain-row ${active ? "is-active" : "is-past"}`}
                  >
                    <span className="cl-chain-idx label-mono">{`0${i + 1}`}</span>
                    <span className="cl-chain-cause">{c.cause}</span>
                    <span className="cl-chain-arrow">→</span>
                    <span className="cl-chain-effect">{c.effect}</span>
                  </div>
                );
              })}
            </div>
          )}

          {locked && (
            <div className="cl-verdict">
              <div className="cl-verdict-l1 cl-rise" style={{ animationDelay: "1600ms" }}>
                数据稀缺不是偶然，
              </div>
              <div className="cl-verdict-l2 cl-rise" style={{ animationDelay: "2200ms" }}>
                是<span className="cl-verdict-em">成本结构</span>的结果。
              </div>
            </div>
          )}
        </div>

        {/* ─── 右：循环图（跨 step 持续存在） ─── */}
        <div className="cl-diagram">
          <svg viewBox="0 0 1000 860" className="cl-svg">
            {/* 幽灵环 */}
            <circle
              className="cl-ghost"
              cx="500"
              cy="430"
              r="312"
              pathLength={1}
            />

            {/* 已点亮的弧 */}
            {ARCS.map((d, i) => {
              const shown = step >= i + 1;
              if (!shown) return null;
              const isNew = step === i + 1;
              return (
                <g key={d}>
                  <path
                    className={`cl-arc ${isNew ? "is-new" : ""} ${locked ? "is-locked" : ""}`}
                    d={d}
                    pathLength={1}
                  />
                  {/* 弧向箭头（弧终点处） */}
                  <path
                    className={`cl-arc-head ${isNew ? "is-new" : ""} ${locked ? "is-locked" : ""}`}
                    d={arrowAt(i)}
                  />
                </g>
              );
            })}

            {/* 节点：起点"贵"从 step1 亮；其余随弧到达点亮 */}
            {NODES.map((n, i) => {
              const reached = step >= (i === 0 ? 1 : i);
              const active =
                (step === i && i !== 0) || (step === 1 && i <= 1) || (locked && i === 0);
              return (
                <g
                  key={n.id}
                  className={[
                    "cl-node",
                    reached ? "is-on" : "",
                    active && reached ? "is-hot" : "",
                    locked ? "is-locked" : "",
                  ].join(" ")}
                >
                  <circle className="cl-node-ring" cx={n.x} cy={n.y} r="94" />
                  <circle className="cl-node-fill" cx={n.x} cy={n.y} r="94" />
                  <text className="cl-node-label" x={n.x} y={n.y} textAnchor="middle">
                    {n.label}
                  </text>
                  <text className="cl-node-sub" x={n.x} y={n.y + 40} textAnchor="middle">
                    {n.sub}
                  </text>
                </g>
              );
            })}

            {/* 锁死中心 */}
            {locked && (
              <g className="cl-lock">
                <text className="cl-lock-cn" x="500" y="416" textAnchor="middle">
                  死循环
                </text>
                <text className="cl-lock-en" x="500" y="472" textAnchor="middle">
                  LOCKED
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}

/* 每段弧终点的小箭头（手工定位，指向行进方向） */
function arrowAt(arcIdx: number): string {
  switch (arcIdx) {
    case 0: // 到达右节点上方，方向朝下
      return "M 812 316 L 800 288 L 826 292 Z";
    case 1: // 到达下节点右侧，方向朝左
      return "M 614 732 L 642 720 L 638 746 Z";
    case 2: // 到达左节点下方，方向朝上
      return "M 188 544 L 200 572 L 174 568 Z";
    default: // 到达上节点左侧，方向朝右
      return "M 386 128 L 358 140 L 362 114 Z";
  }
}
