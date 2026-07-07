import type { ChapterStepProps } from "../../registry/types";
import "./ThreeBodies.css";

/*
 * Chapter 06 — three-bodies · 三端共存的身体
 *
 * Scenes:
 *   A  step 0     否定公式：桌面 AI + 机器人外壳 被盖章否掉
 *   B  step 1     三端同时亮起 → 连线汇聚到同一个核心
 *   C  step 2     积累的是什么：不是一串回复
 */

const BODIES = [
  { id: "digital", label: "数字身体", sub: "电脑里 · 屏幕中的它" },
  { id: "physical", label: "物理身体", sub: "现实里 · 桌面与房间" },
  { id: "compute", label: "外部计算端", sub: "云端 · 支撑复杂能力" },
];

const GAINS = [
  { title: "理解空间", sub: "房间的布局 · 光线 · 障碍" },
  { title: "处理限制", sub: "电量 · 力气 · 够不着的地方" },
  { title: "一起完成任务的方式", sub: "你的习惯 · 它的分工" },
];

/* 数字身体：屏幕里的小机器线稿 */
function DigitalGlyph() {
  return (
    <svg viewBox="0 0 300 210" className="tb-glyph">
      <rect className="tb-glyph-stroke" x="20" y="12" width="260" height="160" rx="10" />
      <line className="tb-glyph-stroke" x1="110" y1="196" x2="190" y2="196" />
      <line className="tb-glyph-stroke" x1="150" y1="172" x2="150" y2="196" />
      {/* 屏幕里的小机器 */}
      <g className="tb-glyph-bot">
        <ellipse className="tb-glyph-accent" cx="150" cy="96" rx="42" ry="30" />
        <circle className="tb-glyph-eye" cx="136" cy="92" r="5" />
        <circle className="tb-glyph-eye" cx="164" cy="92" r="5" />
        <line className="tb-glyph-accent" x1="112" y1="110" x2="88" y2="132" />
        <line className="tb-glyph-accent" x1="188" y1="110" x2="212" y2="132" />
        <line className="tb-glyph-accent" x1="126" y1="122" x2="112" y2="144" />
        <line className="tb-glyph-accent" x1="174" y1="122" x2="188" y2="144" />
      </g>
    </svg>
  );
}

/* 外部计算端：机柜线稿 */
function ComputeGlyph() {
  return (
    <svg viewBox="0 0 300 210" className="tb-glyph">
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            className="tb-glyph-stroke"
            x="60"
            y={22 + i * 60}
            width="180"
            height="46"
            rx="6"
          />
          <circle className={`tb-glyph-led tb-led-${i}`} cx="90" cy={45 + i * 60} r="6" />
          <line
            className="tb-glyph-stroke"
            x1="120"
            y1={45 + i * 60}
            x2="216"
            y2={45 + i * 60}
          />
        </g>
      ))}
    </svg>
  );
}

export default function ThreeBodies({ step }: ChapterStepProps) {
  /* ─── Scene A · step 0 — 否定公式 ─── */
  if (step === 0) {
    return (
      <div className="tb-scene scene-pad tb-deny">
        <div className="kicker tb-rise">产品形态 · 它到底是什么</div>
        <div className="tb-formula">
          <span className="tb-f-chip tb-rise" style={{ animationDelay: "260ms" }}>
            桌面 AI
          </span>
          <span className="tb-f-op tb-rise" style={{ animationDelay: "620ms" }}>
            +
          </span>
          <span className="tb-f-chip tb-rise" style={{ animationDelay: "860ms" }}>
            机器人外壳
          </span>
          <div className="tb-f-stamp">
            <span>不是</span>
          </div>
        </div>
        <div className="tb-deny-note tb-rise" style={{ animationDelay: "2300ms" }}>
          外壳可以装出来，身体装不出来。
        </div>
      </div>
    );
  }

  /* ─── Scene C · step 2 — 积累的是什么 ─── */
  if (step >= 2) {
    return (
      <div className="tb-scene scene-pad tb-gain">
        <div className="tb-gain-lead tb-rise">
          它积累的不是
          <span className="tb-gain-strike">
            一串回复
            <span className="tb-gain-strike-line" />
          </span>
          ，而是 ——
        </div>
        <div className="tb-gain-list">
          {GAINS.map((g, i) => (
            <div
              key={g.title}
              className="tb-gain-row"
              style={{ animationDelay: `${1500 + i * 1300}ms` }}
            >
              <span className="tb-gain-idx label-mono">{`0${i + 1}`}</span>
              <span className="tb-gain-title">{g.title}</span>
              <span className="tb-gain-sub">{g.sub}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ─── Scene B · step 1 — 三端亮起 → 汇聚 ─── */
  const converged = step >= 1;
  return (
    <div className="tb-scene scene-pad tb-trio">
      <div className="tb-trio-head">
        <div className="kicker">
          {converged ? "几个入口，同一个它" : "从一开始，就是三端共存的身体"}
        </div>
        <div className="label-mono">One Companion · Three Bodies</div>
      </div>
      <hr className="rule tb-trio-rule" />

      <div className="tb-cards">
        {BODIES.map((b, i) => {
          const lit = converged || step >= i + 2;
          const active = !converged && step === i + 2;
          return (
            <div
              key={b.id}
              className={[
                "tb-card",
                lit ? "is-lit" : "is-ghost",
                active ? "is-active" : "",
                converged ? "is-linked" : "",
              ].join(" ")}
              style={{ animationDelay: `${i * 160}ms` }}
            >
              <div className="tb-card-tag label-mono">{`BODY 0${i + 1}`}</div>
              {lit ? (
                <>
                  <div className="tb-card-visual">
                    {b.id === "digital" && <DigitalGlyph />}
                    {b.id === "physical" && (
                      <img
                        className="tb-card-photo"
                        src={`${import.meta.env.BASE_URL}img/mechclaw-home.png`}
                        alt="客厅里的智械宝贝渲染图"
                      />
                    )}
                    {b.id === "compute" && <ComputeGlyph />}
                  </div>
                  <div className="tb-card-label">{b.label}</div>
                  <div className="tb-card-sub">{b.sub}</div>
                </>
              ) : (
                <div className="tb-card-empty">
                  <span className="tb-card-q">?</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 汇聚区：三条线 → 核心 */}
      <div className="tb-converge">
        <svg viewBox="0 0 1720 180" className="tb-converge-svg" preserveAspectRatio="none">
          {converged &&
            [287, 860, 1433].map((x, i) => (
              <path
                key={x}
                className="tb-link"
                d={`M ${x} 0 C ${x} 90, 860 60, 860 150`}
                pathLength={1}
                style={{ animationDelay: `${200 + i * 260}ms` }}
              />
            ))}
        </svg>
        <div className={`tb-core ${converged ? "is-on" : ""}`}>
          <div className="tb-core-label">同一个硅基伙伴</div>
          <div className="tb-core-sub label-mono">会积累经验 · EXPERIENCE PERSISTS</div>
        </div>
      </div>
    </div>
  );
}
