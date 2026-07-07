import type { ChapterStepProps } from "../../registry/types";
import "./ChildMachine.css";

/*
 * Chapter 05 — child-machine · 机器可以被教育着长大
 *
 * Scenes:
 *   A  step 0     1950 时间锚点 + 图灵档案照
 *   B  step 1     成人出厂 vs 被教育长大（环境/反馈/时间生长线）
 *   C  step 2     角色转换：工程师 → 训练员
 *   D  step 3     三个日常命令升格为"可教学片段"
 */

const EPISODES = [
  { quote: "别挡路", note: "通行规则" },
  { quote: "先充电", note: "自我维护优先级" },
  { quote: "拿不动就求助", note: "能力边界 · 求助策略" },
];

export default function ChildMachine({ step }: ChapterStepProps) {
  /* ─── Scene A · step 0 — 1950 ─── */
  if (step === 0) {
    return (
      <div className="cm-scene scene-pad cm-turing">
        <div className="cm-turing-copy">
          <div className="kicker cm-rise">概念源头 · Computing Machinery and Intelligence</div>
          <div className="cm-year hero-num cm-rise" style={{ animationDelay: "240ms" }}>
            1950
          </div>
          <h1 className="cm-turing-h cm-rise" style={{ animationDelay: "700ms" }}>
            图灵提出 <span className="cm-turing-em">Child Machine</span>
          </h1>
          <div className="cm-turing-note cm-rise" style={{ animationDelay: "1100ms" }}>
            与其模拟成人的心智，不如先制造一个孩子的心智，再去教育它。
          </div>
          <div className="cm-timeline cm-rise" style={{ animationDelay: "1500ms" }}>
            <div className="cm-tl-line" />
            <div className="cm-tl-tick cm-tl-t1">
              <span className="label-mono">1950 · Child Machine</span>
            </div>
            <div className="cm-tl-tick cm-tl-t2">
              <span className="label-mono">今天 · 具身智能时代</span>
            </div>
          </div>
        </div>
        <div className="cm-portrait">
          <img
            className="cm-portrait-img"
            src={`${import.meta.env.BASE_URL}img/alan-turing-1951.jpg`}
            alt="Alan Turing 档案照片"
          />
          <div className="cm-portrait-cap label-mono">ALAN TURING · 1951 · 档案照片</div>
        </div>
      </div>
    );
  }

  /* ─── Scene B · step 1 — 不必成人出厂 ─── */
  if (step === 1) {
    return (
      <div className="cm-scene scene-pad cm-grow">
        <h2 className="cm-grow-h cm-rise">
          智能，<span className="cm-grow-em">不必成人出厂。</span>
        </h2>
        <div className="cm-grow-body">
          {/* 左：成人出厂（静态、封闭） */}
          <div className="cm-grow-left cm-rise" style={{ animationDelay: "500ms" }}>
            <div className="cm-adult">
              <div className="cm-adult-box">
                <span className="cm-adult-label">成人出厂</span>
                <span className="label-mono">SEALED · v1.0 · 不再生长</span>
              </div>
            </div>
          </div>
          {/* 右：被教育长大（生长线穿过三个养分） */}
          <div className="cm-grow-right">
            <svg viewBox="0 0 880 460" className="cm-grow-svg">
              <path
                className="cm-grow-curve"
                d="M 40 420 C 240 416, 380 380, 520 300 C 660 220, 760 140, 830 52"
                pathLength={1}
              />
              {[
                { x: 200, y: 404, label: "环境", delay: 1500 },
                { x: 520, y: 300, label: "反馈", delay: 2100 },
                { x: 760, y: 140, label: "时间", delay: 2700 },
              ].map((n) => (
                <g key={n.label} className="cm-grow-node" style={{ animationDelay: `${n.delay}ms` }}>
                  <circle className="cm-grow-dot" cx={n.x} cy={n.y} r="11" />
                  <text className="cm-grow-label" x={n.x} y={n.y - 34} textAnchor="middle">
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
            <div className="cm-grow-tag label-mono cm-rise" style={{ animationDelay: "3300ms" }}>
              先可被教育，再慢慢长大
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ─── Scene C · step 2 — 角色转换 ─── */
  if (step === 2) {
    return (
      <div className="cm-scene scene-pad cm-role">
        <div className="kicker cm-rise">把 Child Machine 带进具身智能时代</div>
        <div className="cm-role-stage">
          <div className="cm-role-lead cm-rise" style={{ animationDelay: "300ms" }}>
            教它的人，不需要是
          </div>
          <div className="cm-role-swap">
            <span className="cm-role-old">工程师</span>
            <span className="cm-role-arrow">→</span>
            <span className="cm-role-new">训练员</span>
          </div>
          <div className="cm-role-note cm-rise" style={{ animationDelay: "2400ms" }}>
            用户不是工程师，但可以是训练员 —— 每一次日常互动，都是一堂课。
          </div>
        </div>
      </div>
    );
  }

  /* ─── Scene D · step 3 — 可教学片段 ─── */
  const upgraded = step >= 3;
  return (
    <div className="cm-scene scene-pad cm-teach">
      <div className="cm-teach-head">
        <div className="kicker">训练员的一天 · 三个瞬间</div>
        <div className="label-mono">Teachable Episodes</div>
      </div>
      <hr className="rule cm-teach-rule" />

      <div className="cm-bubbles">
        {EPISODES.map((e, i) => {
          const shown = upgraded || step >= i + 3;
          if (!shown) return <div key={e.quote} className="cm-bubble-slot" />;
          const latest = !upgraded && step === i + 3;
          return (
            <div key={e.quote} className="cm-bubble-slot">
              <div
                className={[
                  "cm-bubble",
                  latest ? "is-latest" : "",
                  upgraded ? "is-upgraded" : !latest ? "is-past" : "",
                ].join(" ")}
                style={{ animationDelay: `${i * 180}ms` }}
              >
                <div className="cm-bubble-say">
                  <span className="cm-bubble-once">一次</span>
                  「{e.quote}」
                </div>
                <div className="cm-bubble-note label-mono">
                  {upgraded ? `已写入经验 · ${e.note}` : `EP.0${i + 1}`}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cm-teach-floor">
        {upgraded ? (
          <div className="cm-upgrade">
            <span className="cm-upgrade-old">
              普通命令
              <span className="cm-upgrade-strike" />
            </span>
            <span className="cm-upgrade-arrow">→</span>
            <span className="cm-upgrade-new">可教学片段</span>
          </div>
        ) : (
          <div className="cm-teach-hint label-mono">
            {`EPISODES ${Math.max(0, step - 2)} / 3`}
          </div>
        )}
      </div>
    </div>
  );
}
