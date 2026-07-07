import type { SyntheticEvent } from "react";
import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import { NumberTicker } from "../../shared/NumberTicker";
import type { ChapterStepProps } from "../../registry/types";
import "./WhyNowV2.css";

const WANG = `${import.meta.env.BASE_URL}assets/wang-tao.png`;
const ANDREW = `${import.meta.env.BASE_URL}assets/andrew-ng.jpg`;
const TECH = [
  { title: "大模型 / Agent", note: "对话 · 推理 · 任务分解" },
  { title: "长期记忆", note: "连续身份 · 自我修正" },
  { title: "多模态推理", note: "语言、图像、动作合流" },
];
const VISION = ["多模态感知", "单目深度", "三维理解"];
const VALIDATION = ["空间感知链路", "OpenClaw 原型", "小机器人具身端", "跨终端连续主体"];

function hideImg(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.classList.add("is-missing");
}

export default function WhyNowV2({ step }: ChapterStepProps) {
  return (
    <div className="yw-root">
      <div className="yw-grid" aria-hidden />
      <div className="yw-particles" aria-hidden>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <span key={i} className={`yw-particle yw-particle-${i}`} />
        ))}
      </div>

      <SceneFade active={step === 0}>
        <section className="yw-scene yw-title">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            WHY NOW
          </Reveal>
          <Reveal kind="blur" duration={840} className="yw-title-main serif-cn">
            为什么现在可以做？
          </Reveal>
          <Reveal kind="rise" duration={620} delay={440} className="yw-title-sub">
            三条技术线，同时到达可用区间。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="yw-scene yw-tech">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            LINE 01 · DIGITAL INTELLIGENCE
          </Reveal>
          <div className="yw-tech-row">
            {TECH.map((item, i) => (
              <Reveal
                key={item.title}
                kind="scale"
                duration={560}
                delay={i * 150}
                className="yw-tech-card"
              >
                <span className="yw-card-index mono">0{i + 1}</span>
                <strong>{item.title}</strong>
                <span>{item.note}</span>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="yw-scene yw-vision">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            LINE 02 · EMBODIED PERCEPTION
          </Reveal>
          <Reveal kind="blur" duration={780} className="yw-vision-title serif-cn">
            让小机器人
            <br />
            看见空间。
          </Reveal>
          <div className="yw-depth-stage">
            <span className="yw-depth-camera">RGB</span>
            <svg viewBox="0 0 720 360" className="yw-depth-rays" aria-hidden>
              <path d="M90 180 L350 58" />
              <path d="M90 180 L390 180" />
              <path d="M90 180 L350 304" />
            </svg>
            <div className="yw-depth-cloud" aria-hidden>
              {Array.from({ length: 28 }, (_, i) => (
                <span key={i} className={`yw-depth-dot yw-depth-dot-${i}`} />
              ))}
            </div>
            <div className="yw-vision-tags">
              {VISION.map((item, i) => (
                <Reveal
                  key={item}
                  kind="rise"
                  duration={480}
                  delay={640 + i * 120}
                  className="yw-vision-tag"
                >
                  {item}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="yw-scene yw-hardware">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            LINE 03 · SMALL HARDWARE
          </Reveal>
          <Reveal kind="blur" duration={780} className="yw-hardware-title serif-cn">
            小型机器人硬件，
            <br />
            终于变得可改造。
          </Reveal>
          <div className="yw-hardware-board">
            {["便宜", "开放", "可改造"].map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={520}
                delay={i * 140}
                className="yw-hardware-cell"
              >
                <NumberTicker to={i + 1} from={0} decimals={0} duration={600} delay={i * 120} />
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="yw-scene yw-trust">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            TRUST IN PHYSICAL WORLD
          </Reveal>
          <Reveal kind="scale" duration={760} className="yw-quote-card">
            <div className="yw-quote-main">
              <span className="yw-quote-label mono">王弢的信任底线</span>
              <p className="serif-cn">
                机器人十次里摔碎一次杯子，
                <br />
                信任就回不来了。
              </p>
            </div>
            <div className="yw-quote-people">
              <div className="yw-person">
                <div className="yw-person-avatar">
                  <span className="yw-avatar-fallback">王</span>
                  <img src={WANG} alt="王弢" onError={hideImg} />
                </div>
                <div className="yw-person-copy">
                  <span className="yw-person-name serif-cn">王弢</span>
                  <span className="yw-person-meta">
                    ROVAR X3 创始人 · 前小鹏机器人公司创新战略总监
                  </span>
                </div>
              </div>
              <span className="yw-mentor-line mono">师从 / studied with</span>
              <div className="yw-person yw-person-mentor">
                <div className="yw-person-avatar">
                  <span className="yw-avatar-fallback">NG</span>
                  <img src={ANDREW} alt="吴恩达" onError={hideImg} />
                </div>
                <div className="yw-person-copy">
                  <span className="yw-person-name serif-cn">吴恩达</span>
                  <span className="yw-person-meta">
                    AI 先驱 · Google Brain / Coursera 创始人
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="yw-scene yw-not-home">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            FIRST WEDGE
          </Reveal>
          <div className="yw-wedge">
            <Reveal kind="wipe-r" duration={620} className="yw-wedge-card yw-wedge-muted">
              <span className="yw-card-index mono">不从这里开始</span>
              <strong className="serif-cn">全能家务机器人</strong>
            </Reveal>
            <Reveal kind="scale" duration={720} delay={260} className="yw-wedge-card yw-wedge-strong">
              <span className="yw-card-index mono">先从这里开始</span>
              <strong className="serif-cn">小型、可控、低风险</strong>
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 6}>
        <section className="yw-scene yw-low-risk">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            TRUST ACCUMULATION
          </Reveal>
          <Reveal kind="blur" duration={800} className="yw-low-title serif-cn">
            信任靠一次次
            <br />
            没出事的小行动积累。
          </Reveal>
          <div className="yw-risk-ladder">
            {["观察", "移动", "互动", "共同任务"].map((item, i) => (
              <Reveal
                key={item}
                kind="rise"
                duration={500}
                delay={i * 130}
                className={`yw-risk-step yw-risk-step-${i}`}
              >
                {item}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 7}>
        <section className="yw-scene yw-body">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            SCI-FI REVERSAL
          </Reveal>
          <div className="yw-body-stage">
            <Reveal kind="wipe-r" duration={660} className="yw-body-card yw-body-old">
              <span className="yw-card-index mono">过去</span>
              <strong className="serif-cn">等待身体里的灵魂出现</strong>
            </Reveal>
            <Reveal kind="scale" duration={760} delay={280} className="yw-body-card yw-body-new">
              <span className="yw-card-index mono">今天</span>
              <strong className="serif-cn">让数字智能长出身体</strong>
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 8}>
        <section className="yw-scene yw-validation">
          <Reveal kind="fall" duration={520} className="yw-kicker mono">
            WHAT WE ARE VALIDATING
          </Reveal>
          <div className="yw-validation-grid">
            {VALIDATION.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={520}
                delay={i * 120}
                className="yw-validation-card"
              >
                <span className="yw-card-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>
    </div>
  );
}
