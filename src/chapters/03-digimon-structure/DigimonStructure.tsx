import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./DigimonStructure.css";

const HERO = `${import.meta.env.BASE_URL}img/coexist-city.png`;
const JOURNEY = ["任务", "失败", "选择", "修复"];

export default function DigimonStructure({ step }: ChapterStepProps) {
  return (
    <div className="ds-root">
      <div className="ds-horizon" aria-hidden />
      <div className="ds-sparks" aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`ds-spark ds-spark-${i}`} />
        ))}
      </div>

      <SceneFade active={step === 0}>
        <section className="ds-scene ds-adventure">
          <Reveal kind="fall" duration={520} className="ds-kicker mono">
            CULTURE PROTOTYPE
          </Reveal>
          <div className="ds-adventure-stage">
            <Reveal kind="scale" duration={760} className="ds-image-frame">
              <img src={HERO} alt="年轻人与机械伙伴的原创冒险感概念图" />
              <span className="ds-image-label mono">PLACEHOLDER · 可替换为真实视频素材</span>
            </Reveal>
            <Reveal kind="blur" duration={820} delay={280} className="ds-adventure-title serif-cn">
              打动人的，
              <br />
              不只是机器更强。
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="ds-scene ds-change">
          <Reveal kind="fall" duration={520} className="ds-kicker mono">
            NOT ONLY EVOLUTION
          </Reveal>
          <Reveal kind="blur" duration={840} className="ds-change-title serif-cn">
            关键是：
            <br />
            人也在经历里变化。
          </Reveal>
          <div className="ds-change-pair" aria-hidden>
            <span className="ds-change-node ds-change-node-left">MECH</span>
            <span className="ds-change-line" />
            <span className="ds-change-node ds-change-node-right">HUMAN</span>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="ds-scene ds-bystander">
          <Reveal kind="fall" duration={520} className="ds-kicker mono">
            WRONG FUTURE
          </Reveal>
          <div className="ds-bystander-grid">
            <Reveal kind="wipe-r" duration={660} className="ds-bystander-panel ds-bystander-panel-on">
              <span className="ds-panel-tag mono">机器</span>
              <strong className="serif-cn">越来越能干</strong>
              <span className="ds-panel-meter"><span /></span>
            </Reveal>
            <Reveal kind="wipe-r" duration={660} delay={220} className="ds-bystander-panel ds-bystander-panel-off">
              <span className="ds-panel-tag mono">人</span>
              <strong className="serif-cn">越来越旁观</strong>
              <span className="ds-panel-meter"><span /></span>
            </Reveal>
          </div>
          <Reveal kind="rise" duration={620} delay={520} className="ds-bystander-note">
            这不是我们想要的未来。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="ds-scene ds-reciprocal">
          <Reveal kind="fall" duration={520} className="ds-kicker mono">
            RECIPROCAL FORMATION
          </Reveal>
          <div className="ds-reciprocal-stage">
            <Reveal kind="scale" duration={660} className="ds-reciprocal-card">
              <span className="ds-rec-tag mono">机器伙伴</span>
              <strong className="serif-cn">学习世界</strong>
              <p>空间、动作、限制、反馈</p>
            </Reveal>
            <svg className="ds-reciprocal-svg" viewBox="0 0 520 220" aria-hidden>
              <path className="ds-rec-path ds-rec-path-a" d="M40 110 C 148 20, 374 20, 480 110" />
              <path className="ds-rec-path ds-rec-path-b" d="M480 110 C 374 200, 148 200, 40 110" />
            </svg>
            <Reveal kind="scale" duration={660} delay={180} className="ds-reciprocal-card">
              <span className="ds-rec-tag mono">人</span>
              <strong className="serif-cn">重新行动</strong>
              <p>提问、动手、复盘、承担</p>
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="ds-scene ds-journey">
          <Reveal kind="fall" duration={520} className="ds-kicker mono">
            RELATION COMES FROM EVENTS
          </Reveal>
          <Reveal kind="blur" duration={760} className="ds-journey-title serif-cn">
            关系不是设置出来的。
          </Reveal>
          <div className="ds-journey-map">
            {JOURNEY.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={540}
                delay={i * 160}
                className="ds-journey-stop"
              >
                <span className="ds-stop-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
            <span className="ds-journey-road" aria-hidden />
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="ds-scene ds-partner">
          <Reveal kind="fall" duration={520} className="ds-kicker mono">
            RELATION DEFINITION
          </Reveal>
          <div className="ds-not-row">
            {["宠物", "玩具", "助手"].map((item, i) => (
              <Reveal
                key={item}
                kind="wipe-r"
                duration={540}
                delay={i * 130}
                className="ds-not-card"
              >
                <span className="ds-not-x" />
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
          <Reveal kind="blur" duration={860} delay={520} className="ds-partner-title serif-cn">
            更像一个搭档。
          </Reveal>
          <Reveal kind="rise" duration={620} delay={920} className="ds-partner-sub">
            它的变化，应该让你也变得不同。
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
