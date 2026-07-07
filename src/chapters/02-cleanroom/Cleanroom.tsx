import type { ChapterStepProps } from "../../registry/types";
import "./Cleanroom.css";

/*
 * Chapter 02 — cleanroom · 无尘房里的精密仪器
 *
 * Scenes:
 *   A  step 0  观察窗：实验室真实照片被封在无尘房观察框里，扫描线扫过
 *   B  step 1  三个受控条件逐条压上（设备昂贵 / 环境受控 / 专业调试）
 *   C  step 2  对照：实验室 vs 普通人的家，距离被丈量出来
 */

const CONDITIONS = [
  { num: "01", title: "设备昂贵", meta: "整机 · 传感 · 算力", fill: 0.92 },
  { num: "02", title: "环境受控", meta: "固定光照 · 固定布局", fill: 0.78 },
  { num: "03", title: "专业调试", meta: "工程师 · 以月计", fill: 0.85 },
];

/* 观察窗（含照片 + 扫描线 + 角标读数） */
function Chamber({ dimmed }: { dimmed?: boolean }) {
  return (
    <div className={`cr-chamber ${dimmed ? "is-dim" : ""}`}>
      <img
        className="cr-chamber-img"
        src={`${import.meta.env.BASE_URL}img/lab-debug.png`}
        alt="实验室里被调试的机器人"
      />
      <div className="cr-chamber-scan" />
      <span className="cr-bracket cr-b-tl" />
      <span className="cr-bracket cr-b-tr" />
      <span className="cr-bracket cr-b-bl" />
      <span className="cr-bracket cr-b-br" />
      <div className="cr-chamber-hud label-mono">
        <span>CLEANROOM · CONTROLLED</span>
        <span className="cr-hud-dot" />
      </div>
      <div className="cr-chamber-cap label-mono">图：受控实验环境 · 长期调试中</div>
    </div>
  );
}

export default function Cleanroom({ step }: ChapterStepProps) {
  /* ─── Scene A · step 0 — 观察窗 ─── */
  if (step === 0) {
    return (
      <div className="cr-scene scene-pad">
        <div className="cr-open">
          <div className="cr-open-copy">
            <div className="kicker cr-rise" style={{ animationDelay: "100ms" }}>
              现有路线 · The Cleanroom Path
            </div>
            <h1 className="cr-open-h">
              <span className="cr-rise" style={{ animationDelay: "300ms" }}>
                设备越精密，
              </span>
              <span className="cr-rise cr-open-em" style={{ animationDelay: "700ms" }}>
                离日常越远。
              </span>
            </h1>
            <div className="cr-rise cr-open-note" style={{ animationDelay: "1200ms" }}>
              像在无尘房里做精密仪器 —— 有价值，但难以低成本规模化
            </div>
          </div>
          <Chamber />
        </div>
      </div>
    );
  }

  /* ─── Scene B · step 1 — 受控条件逐条压上 ─── */
  if (step === 1) {
    return (
      <div className="cr-scene scene-pad">
        <div className="cr-cond-head">
          <div className="kicker">这套能力，靠三个前提撑着</div>
          <div className="label-mono">Preconditions · 01–03</div>
        </div>
        <hr className="rule cr-cond-rule" />
        <div className="cr-cond-body">
          <div className="cr-cond-chamber">
            <Chamber dimmed />
          </div>
          <div className="cr-cond-list">
            {CONDITIONS.map((c, i) => (
              <div
                key={c.num}
                className="cr-cond-row"
                style={{ animationDelay: `${400 + i * 620}ms` }}
              >
                <div className="cr-cond-num hero-num">{c.num}</div>
                <div className="cr-cond-main">
                  <div className="cr-cond-title">{c.title}</div>
                  <div className="cr-cond-meta label-mono">{c.meta}</div>
                  <div className="cr-cond-track">
                    <div
                      className="cr-cond-fill"
                      style={{
                        width: `${c.fill * 100}%`,
                        animationDelay: `${640 + i * 620}ms`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ─── Scene C · step 2 — 实验室 vs 家：距离被丈量 ─── */
  return (
    <div className="cr-scene scene-pad cr-gap">
      <div className="cr-gap-verdict">
        <span className="cr-rise" style={{ animationDelay: "150ms" }}>
          实验能力
        </span>
        <span className="cr-rise cr-gap-neq" style={{ animationDelay: "1500ms" }}>
          ≠
        </span>
        <span className="cr-rise" style={{ animationDelay: "600ms" }}>
          生活能力
        </span>
      </div>

      <div className="cr-gap-stage">
        {/* 左：实验室（照片灰化） */}
        <div className="cr-gap-lab cr-rise" style={{ animationDelay: "100ms" }}>
          <img
            className="cr-gap-lab-img"
            src={`${import.meta.env.BASE_URL}img/lab-debug.png`}
            alt="实验室"
          />
          <div className="cr-gap-tag label-mono">受控实验室</div>
        </div>

        {/* 中：丈量线 */}
        <div className="cr-gap-measure">
          <div className="cr-gap-line" />
          <div className="cr-gap-dist label-mono">距离 · 仍然很远</div>
        </div>

        {/* 右：普通人的家（线稿） */}
        <div className="cr-gap-home cr-rise" style={{ animationDelay: "500ms" }}>
          <svg viewBox="0 0 420 340" className="cr-home-svg">
            {/* 屋顶 + 墙 */}
            <path className="cr-home-stroke" d="M 30 160 L 210 40 L 390 160" pathLength={1} />
            <path
              className="cr-home-stroke cr-home-s2"
              d="M 62 160 L 62 310 L 358 310 L 358 160"
              pathLength={1}
            />
            {/* 沙发 */}
            <path
              className="cr-home-stroke cr-home-s3"
              d="M 96 268 L 96 226 Q 96 214 108 214 L 176 214 Q 188 214 188 226 L 188 268 Z"
              pathLength={1}
            />
            {/* 桌 + 台灯 */}
            <path
              className="cr-home-stroke cr-home-s4"
              d="M 236 268 L 236 232 L 330 232 L 330 268 M 283 232 L 283 196 M 265 196 L 301 196 L 283 172 Z"
              pathLength={1}
            />
            {/* 窗 */}
            <path
              className="cr-home-stroke cr-home-s5"
              d="M 120 120 L 300 120 M 210 40 L 210 120"
              pathLength={1}
            />
          </svg>
          <div className="cr-gap-tag label-mono">普通人的家</div>
        </div>
      </div>

      <div className="cr-gap-note cr-rise" style={{ animationDelay: "2100ms" }}>
        调出来的能力，出不了这间房。
      </div>
    </div>
  );
}
