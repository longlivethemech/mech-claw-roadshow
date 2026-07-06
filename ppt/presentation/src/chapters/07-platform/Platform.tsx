import type { ChapterStepProps } from "../../registry/types";
import "./Platform.css";

/*
 * Chapter 07 — platform · 低成本持续学习平台
 *
 * Scenes:
 *   A  step 0  用户侧价值：一起长大的硅基伙伴（真实生活画面）
 *   B  step 1  双价值并置：用户 / 产业
 *   C  step 2  路径展开：实验室 → 真实生活（含实机视频）
 *   D  step 3  终幕金句：智能萌芽的地方
 */

export default function Platform({ step }: ChapterStepProps) {
  /* ─── Scene A · step 0 — 用户侧 ─── */
  if (step === 0) {
    return (
      <div className="pf-scene scene-pad pf-user">
        <div className="pf-user-copy">
          <div className="kicker pf-rise">价值 · 对用户</div>
          <h1 className="pf-user-h">
            <span className="pf-rise" style={{ animationDelay: "260ms" }}>
              和自己
            </span>
            <span className="pf-rise pf-user-em" style={{ animationDelay: "620ms" }}>
              一起长大
            </span>
            <span className="pf-rise" style={{ animationDelay: "1000ms" }}>
              的硅基伙伴。
            </span>
          </h1>
          <div className="pf-user-note pf-rise" style={{ animationDelay: "1500ms" }}>
            不是买回家就定型的电器 —— 它记得你教过它什么。
          </div>
        </div>
        <div className="pf-user-photo">
          <img
            className="pf-user-img"
            src={`${import.meta.env.BASE_URL}img/child-companion.png`}
            alt="孩子与桌面机器伙伴对视"
          />
          <div className="pf-photo-cap label-mono">概念画面 · 一起长大</div>
        </div>
      </div>
    );
  }

  /* ─── Scene B · step 1 — 双价值 ─── */
  if (step === 1) {
    return (
      <div className="pf-scene scene-pad pf-dual">
        <div className="pf-dual-head">
          <div className="kicker">同一台机器，两种价值</div>
          <div className="label-mono">Dual Value</div>
        </div>
        <hr className="rule pf-dual-rule" />
        <div className="pf-dual-body">
          <div className="pf-dual-card pf-dual-user">
            <div className="pf-dual-tag label-mono">对用户 · FOR THE HOME</div>
            <div className="pf-dual-title">硅基伙伴</div>
            <div className="pf-dual-sub">和自己一起长大 · 越用越懂这个家</div>
          </div>
          <div className="pf-dual-card pf-dual-industry">
            <div className="pf-dual-tag label-mono">对产业 · FOR EMBODIED AI</div>
            <div className="pf-dual-title">
              低成本<br />持续学习平台
            </div>
            <div className="pf-dual-sub">真实生活 = 持续学习的入口 · 卖出机器只是起点</div>
          </div>
        </div>
      </div>
    );
  }

  /* ─── Scene C · step 2 — 实验室 → 真实生活 ─── */
  if (step === 2) {
    return (
      <div className="pf-scene scene-pad pf-path">
        <div className="pf-path-head">
          <div className="kicker">这条路走通后</div>
          <h2 className="pf-path-h pf-rise" style={{ animationDelay: "150ms" }}>
            从少数实验室，<span className="pf-path-em">走进真实生活。</span>
          </h2>
        </div>
        <div className="pf-path-body">
          <div className="pf-path-left">
            <svg viewBox="0 0 980 520" className="pf-path-svg">
              {/* 实验室 */}
              <rect className="pf-svg-stroke" x="40" y="60" width="200" height="150" rx="8" />
              <line className="pf-svg-stroke" x1="80" y1="110" x2="200" y2="110" />
              <line className="pf-svg-stroke" x1="80" y1="150" x2="170" y2="150" />
              <text className="pf-svg-label" x="140" y="250" textAnchor="middle">
                少数实验室
              </text>
              {/* 路径 */}
              <path
                className="pf-svg-route"
                d="M 250 140 C 420 140, 460 380, 640 380"
                pathLength={1}
              />
              {/* 家群 */}
              {[
                { x: 700, y: 330, s: 1, d: 1600 },
                { x: 820, y: 292, s: 0.72, d: 1900 },
                { x: 880, y: 400, s: 0.86, d: 2200 },
              ].map((h) => (
                <g
                  key={h.d}
                  className="pf-svg-home"
                  style={{ animationDelay: `${h.d}ms` }}
                  transform={`translate(${h.x} ${h.y}) scale(${h.s})`}
                >
                  <path className="pf-svg-accent" d="M 0 40 L 60 0 L 120 40 M 12 40 L 12 96 L 108 96 L 108 40" />
                </g>
              ))}
              <text className="pf-svg-label pf-svg-label-homes" x="790" y="470" textAnchor="middle">
                千万个普通人的家
              </text>
            </svg>
            <div className="pf-path-chips">
              {["高频", "低成本", "可恢复"].map((c, i) => (
                <span
                  key={c}
                  className="pf-chip"
                  style={{ animationDelay: `${2600 + i * 700}ms` }}
                >
                  {c}
                  <span className="pf-chip-sub label-mono">的互动</span>
                </span>
              ))}
            </div>
          </div>
          <div className="pf-path-video">
            <video
              className="pf-video"
              src={`${import.meta.env.BASE_URL}video/robot-hello.mp4`}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="pf-photo-cap label-mono">实机 · 桌面原型 · 真实拍摄</div>
          </div>
        </div>
      </div>
    );
  }

  /* ─── Scene D · step 3 — 终幕 ─── */
  return (
    <div className="pf-scene scene-pad pf-final">
      <div className="pf-final-viz" aria-hidden="true">
        <svg viewBox="0 0 700 260" className="pf-final-svg">
          {/* 地板线（家的地面） */}
          <line className="pf-floor" x1="40" y1="220" x2="660" y2="220" pathLength={1} />
          {/* 萌芽 */}
          <path
            className="pf-sprout"
            d="M 350 220 C 350 170, 344 150, 350 108"
            pathLength={1}
          />
          <path className="pf-leaf pf-leaf-l" d="M 349 150 C 320 146, 306 128, 300 106 C 326 108, 344 124, 349 150 Z" />
          <path className="pf-leaf pf-leaf-r" d="M 351 128 C 380 122, 394 104, 400 82 C 374 84, 356 102, 351 128 Z" />
          <circle className="pf-bud" cx="350" cy="104" r="9" />
          <circle className="pf-bud-halo" cx="350" cy="104" r="9" />
        </svg>
      </div>
      <h2 className="pf-final-h">
        <span className="pf-rise" style={{ animationDelay: "200ms" }}>
          生活不是背景，
        </span>
        <span className="pf-rise" style={{ animationDelay: "1400ms" }}>
          而是<span className="pf-final-em">智能萌芽</span>的地方。
        </span>
      </h2>
      <div className="pf-final-brand pf-rise" style={{ animationDelay: "2800ms" }}>
        <span className="pf-final-logo">智械宝贝</span>
        <span className="label-mono">ZHIXIE BAOBEI · EMBODIED AI, RAISED AT HOME</span>
      </div>
    </div>
  );
}
