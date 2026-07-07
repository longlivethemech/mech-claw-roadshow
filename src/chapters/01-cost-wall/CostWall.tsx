import type { ChapterStepProps } from "../../registry/types";
import "./CostWall.css";

/*
 * Chapter 01 — cost-wall · 具身智能卡在成本结构上
 *
 * Scenes:
 *   A  step 0  冷开场：真实度 → 成本 陡升曲线
 *   B  step 1  三个成本压力点成组亮起
 *   C  step 2  进入真实空间：成本尖峰 + 三个风险砸章
 *   D  step 3  定论：路径撞在成本墙上，没打穿
 */

const PRESSURES = [
  {
    num: "01",
    title: "机器人本身贵",
    sub: "整机 · 硬件成本",
    tag: "HARDWARE",
  },
  {
    num: "02",
    title: "数据采集慢",
    sub: "真实世界数据回流",
    tag: "DATA",
  },
  {
    num: "03",
    title: "训练周期长",
    sub: "迭代以周计",
    tag: "TRAINING",
  },
];

const RISKS = [
  { title: "机器会摔", sub: "设备损坏" },
  { title: "环境会变", sub: "扰动空间" },
  { title: "人可能受伤", sub: "安全风险" },
];

export default function CostWall({ step }: ChapterStepProps) {
  /* ─── Scene A · step 0 — 冷开场：陡升曲线 ─── */
  if (step === 0) {
    return (
      <div className="cw-scene scene-pad">
        <div className="cw-open-head">
          <div className="kicker cw-rise" style={{ animationDelay: "80ms" }}>
            具身智能 · Embodied AI · 行业现状
          </div>
          <h1 className="cw-open-h">
            <span className="cw-rise" style={{ animationDelay: "240ms" }}>
              越接近真实世界，
            </span>
            <span
              className="cw-rise cw-open-em"
              style={{ animationDelay: "520ms" }}
            >
              越贵。
            </span>
          </h1>
          <div className="cw-rise cw-open-note" style={{ animationDelay: "900ms" }}>
            模型更聪明还不够 —— 这是一道成本结构题
          </div>
        </div>

        <div className="cw-chart cw-rise" style={{ animationDelay: "700ms" }}>
          <svg viewBox="0 0 1240 470" className="cw-chart-svg">
            {/* axes */}
            <line className="cw-axis" x1="70" y1="420" x2="1190" y2="420" />
            <line className="cw-axis" x1="70" y1="420" x2="70" y2="30" />
            {/* x ticks */}
            {[
              { x: 200, label: "仿真环境" },
              { x: 620, label: "受控实验室" },
              { x: 1040, label: "真实生活" },
            ].map((t) => (
              <g key={t.x}>
                <line className="cw-tick" x1={t.x} y1="420" x2={t.x} y2="430" />
                <text className="cw-tick-label" x={t.x} y="458" textAnchor="middle">
                  {t.label}
                </text>
              </g>
            ))}
            {/* y label */}
            <text className="cw-tick-label" x="70" y="18" textAnchor="start">
              成本 ↑
            </text>
            {/* the cost curve — draws itself */}
            <path
              className="cw-curve"
              d="M 90 400 C 380 392, 640 370, 800 310 C 910 268, 1010 190, 1080 78"
              pathLength={1}
            />
            {/* end dot + halo */}
            <circle className="cw-curve-dot" cx="1080" cy="78" r="9" />
            <circle className="cw-curve-halo" cx="1080" cy="78" r="9" />
            {/* companion costs near the top of the curve */}
            <text className="cw-curve-note" x="880" y="150" textAnchor="end">
              + 越慢
            </text>
            <text className="cw-curve-note cw-curve-note-2" x="960" y="110" textAnchor="end">
              + 越难规模化
            </text>
          </svg>
        </div>
      </div>
    );
  }

  /* ─── Scene B · step 1 — 三个压力点成组亮起 ─── */
  if (step === 1) {
    return (
      <div className="cw-scene scene-pad">
        <div className="cw-grid-head">
          <div className="kicker">成本压在三个环节</div>
          <div className="label-mono">Cost Structure · 01–03</div>
        </div>
        <hr className="rule cw-grid-rule" />

        <div className="cw-grid">
          {PRESSURES.map((p, i) => {
            const revealed = true;
            const active = true;
            if (!revealed) {
              return (
                <div key={p.num} className="cw-slot cw-slot-ghost">
                  <div className="cw-slot-num hero-num">{p.num}</div>
                </div>
              );
            }
            return (
              <div
                key={p.num}
                className={`cw-slot cw-slot-live ${active ? "is-active" : "is-past"}`}
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="cw-slot-num hero-num">{p.num}</div>
                <div className="cw-slot-title">{p.title}</div>
                <div className="cw-slot-sub">{p.sub}</div>

                {/* per-slot micro visual — each pressure acts differently */}
                {i === 0 && (
                  <div className="cw-viz cw-viz-stack">
                    {[3, 2, 1, 0].map((b) => (
                      <div
                        key={b}
                        className="cw-stack-block"
                        style={{ animationDelay: `${260 + b * 110}ms` }}
                      />
                    ))}
                    <div className="cw-stack-arrow">↑</div>
                  </div>
                )}
                {i === 1 && (
                  <div className="cw-viz cw-viz-crawl">
                    <div className="cw-crawl-track">
                      <div className="cw-crawl-fill" />
                    </div>
                    <div className="cw-crawl-meta">
                      <span className="label-mono">数据回流</span>
                      <span className="label-mono cw-crawl-slow">slow…</span>
                    </div>
                  </div>
                )}
                {i === 2 && (
                  <div className="cw-viz cw-viz-weeks">
                    <div className="cw-weeks-line">
                      {Array.from({ length: 14 }, (_, k) => (
                        <span
                          key={k}
                          className="cw-week-tick"
                          style={{ animationDelay: `${240 + k * 30}ms` }}
                        />
                      ))}
                      <span className="cw-weeks-more">→</span>
                    </div>
                    <div className="cw-crawl-meta">
                      <span className="label-mono">一次迭代</span>
                      <span className="label-mono">以周计</span>
                    </div>
                  </div>
                )}
                <div className="cw-slot-tag label-mono">{p.tag}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ─── Scene C · step 2 — 真实空间：尖峰 + 风险砸章 ─── */
  if (step === 2) {
    return (
      <div className="cw-scene scene-pad cw-real">
        <div className="cw-real-head">
          <div className="kicker cw-rise">第四个环节 · 进入真实空间</div>
          <h2 className="cw-real-h">
            <span className="cw-rise" style={{ animationDelay: "160ms" }}>
              试错成本，
            </span>
            <span className="cw-rise cw-real-em" style={{ animationDelay: "420ms" }}>
              急剧变高。
            </span>
          </h2>
        </div>

        {/* the curve returns — and spikes */}
        <div className="cw-spike">
          <svg viewBox="0 0 1240 300" className="cw-spike-svg">
            <line className="cw-axis" x1="40" y1="270" x2="1200" y2="270" />
            <path
              className="cw-spike-path"
              d="M 60 252 C 420 240, 720 216, 880 170 C 960 146, 1010 96, 1030 18"
              pathLength={1}
            />
            <text className="cw-tick-label" x="1030" y="290" textAnchor="middle">
              真实空间
            </text>
          </svg>
        </div>

        <div className="cw-stamps">
          {RISKS.map((r, i) => {
            const shown = true;
            if (!shown) return <div key={r.title} className="cw-stamp-slot" />;
            const isLatest = i === RISKS.length - 1;
            return (
              <div key={r.title} className="cw-stamp-slot">
                <div
                  className={`cw-stamp ${isLatest ? "is-latest" : "is-set"}`}
                  style={{ animationDelay: `${900 + i * 220}ms` }}
                >
                  <div className="cw-stamp-title">{r.title}</div>
                  <div className="cw-stamp-sub label-mono">{r.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ─── Scene D · step 8 — 定论：撞在成本墙上 ─── */
  return (
    <div className="cw-scene scene-pad cw-verdict">
      <div className="cw-verdict-body">
        <div className="cw-verdict-l1 cw-rise" style={{ animationDelay: "200ms" }}>
          这不是某家公司跑得慢，
        </div>
        <h2 className="cw-verdict-l2 cw-rise" style={{ animationDelay: "900ms" }}>
          是这条路的<span className="cw-verdict-em">成本结构</span>
          <br />
          还没被打穿。
        </h2>
      </div>

      {/* the path slams into the wall — and stops */}
      <div className="cw-wall-viz" aria-hidden="true">
        <div className="cw-wall-lane">
          <div className="cw-wall-path" />
          <div className="cw-wall-impact" />
        </div>
        <div className="cw-wall">
          <span className="cw-wall-label label-mono">成本结构</span>
        </div>
      </div>
    </div>
  );
}
