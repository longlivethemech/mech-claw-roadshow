import type { ChapterStepProps } from "../../registry/types";
import "./NewPath.css";

/*
 * Chapter 04 — new-path · 智械宝贝换一条路
 *
 * Scenes:
 *   A  step 0  品牌第一次登场：旧路撞墙停住，新路岔出去
 *   B  step 1  否定式立场：两条旧假设被划掉
 *   C  step 2  四个属性逐个点亮 + 真实产品照（手指与小机器）
 *   D  step 3  金句：家不是展示场景，而是学习发生的地方
 */

const DENIALS = [
  {
    tag: "不做",
    text: "昂贵的大型机器人",
    sub: "整机六位数 · 撞不起 · 摔不起",
  },
  {
    tag: "不假装",
    text: "一开始就解决所有现实世界问题",
    sub: "全能承诺 = 无人兑现的承诺",
  },
];

const TRAITS = [
  { num: "01", title: "小型", sub: "桌面尺度 · 试错成本低" },
  { num: "02", title: "低成本", sub: "普通家庭买得起" },
  { num: "03", title: "高频使用", sub: "每天都在生活里" },
  { num: "04", title: "可恢复", sub: "失败不会变成灾难" },
];

export default function NewPath({ step }: ChapterStepProps) {
  /* ─── Scene A · step 0 — 品牌登场：路岔出去 ─── */
  if (step === 0) {
    return (
      <div className="np-scene scene-pad np-open">
        <div className="np-open-head">
          <div className="kicker np-rise">产品路线 · A Different Road</div>
          <h1 className="np-open-h">
            <span className="np-rise np-brand" style={{ animationDelay: "180ms" }}>
              智械宝贝
            </span>
            <span className="np-rise np-open-line" style={{ animationDelay: "560ms" }}>
              想换一条路。
            </span>
          </h1>
          <div className="np-rise np-open-sub label-mono" style={{ animationDelay: "900ms" }}>
            ZHIXIE BAOBEI · EMBODIED AI, RAISED AT HOME
          </div>
        </div>

        {/* 旧路撞墙停住，新路岔出去 */}
        <div className="np-fork">
          <svg viewBox="0 0 1720 300" className="np-fork-svg">
            {/* 旧路：直行，撞在墙上 */}
            <line className="np-fork-old" x1="40" y1="110" x2="1210" y2="110" pathLength={1} />
            <rect className="np-fork-wall" x="1218" y="40" width="26" height="140" rx="4" />
            <text className="np-fork-old-label" x="1140" y="76" textAnchor="end">
              旧路 · 成本墙
            </text>
            {/* 新路：从中途岔出去，一直画到屏幕外 */}
            <path
              className="np-fork-new"
              d="M 620 110 C 800 110, 900 226, 1120 226 L 1700 226"
              pathLength={1}
            />
            <circle className="np-fork-dot" cx="620" cy="110" r="10" />
            <text className="np-fork-new-label" x="1400" y="272" textAnchor="middle">
              新路 · 进入日常
            </text>
          </svg>
        </div>
      </div>
    );
  }

  /* ─── Scene B · step 1 — 否定式立场 ─── */
  if (step === 1) {
    return (
      <div className="np-scene scene-pad np-deny">
        <div className="kicker np-rise">先说清楚：我们不做什么</div>
        <div className="np-deny-list">
          {DENIALS.map((d, i) => (
            <div
              key={d.tag}
              className="np-deny-card"
              style={{ animationDelay: `${300 + i * 1400}ms` }}
            >
              <div className="np-deny-tag label-mono">{d.tag}</div>
              <div className="np-deny-text">
                {d.text}
                <span
                  className="np-deny-strike"
                  style={{ animationDelay: `${900 + i * 1400}ms` }}
                />
              </div>
              <div className="np-deny-sub" style={{ animationDelay: `${1150 + i * 1400}ms` }}>
                {d.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ─── Scene C · step 2 — 四属性 + 真实产品照 ─── */
  if (step === 2) {
    return (
      <div className="np-scene scene-pad np-traits">
        <div className="np-traits-head">
          <div className="kicker">我们从这样的身体开始</div>
          <div className="label-mono">The Body · 01–04</div>
        </div>
        <hr className="rule np-traits-rule" />
        <div className="np-traits-body">
          <div className="np-photo">
            <img
              className="np-photo-img"
              src={`${import.meta.env.BASE_URL}img/mechclaw-hero.png`}
              alt="小型机器身体在桌面上，与人的手指接触"
            />
            <div className="np-photo-cap label-mono">小型机器身体 · 进入桌面与房间</div>
          </div>
          <div className="np-trait-grid">
            {TRAITS.map((t, i) => (
              <div
                key={t.num}
                className="np-trait"
                style={{ animationDelay: `${900 + i * 950}ms` }}
              >
                <div className="np-trait-num hero-num">{t.num}</div>
                <div className="np-trait-title">{t.title}</div>
                <div className="np-trait-sub">{t.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ─── Scene D · step 3 — 金句：家 ─── */
  return (
    <div className="np-scene scene-pad np-home">
      <div className="np-home-viz" aria-hidden="true">
        <svg viewBox="0 0 560 430" className="np-home-svg">
          <path
            className="np-home-stroke"
            d="M 60 210 L 280 60 L 500 210 M 100 210 L 100 390 L 460 390 L 460 210"
            pathLength={1}
          />
          {/* 屋内的学习脉冲 */}
          <circle className="np-home-core" cx="280" cy="300" r="12" />
          <circle className="np-home-ring np-hr-1" cx="280" cy="300" r="12" />
          <circle className="np-home-ring np-hr-2" cx="280" cy="300" r="12" />
        </svg>
      </div>
      <div className="np-home-copy">
        <div className="np-home-l1 np-rise" style={{ animationDelay: "300ms" }}>
          在这条路上，家不是
          <span className="np-home-strike">
            展示场景
            <span className="np-home-strike-line" />
          </span>
          ，
        </div>
        <h2 className="np-home-l2 np-rise" style={{ animationDelay: "1900ms" }}>
          而是<span className="np-home-em">真实世界学习</span>发生的地方。
        </h2>
      </div>
    </div>
  );
}
