import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./ThreeForms.css";

const ROBOT = `${import.meta.env.BASE_URL}video/robot-hello.mp4`;

const BODY_WORDS = ["会看", "会动", "会探索空间"];
const DESK_WORDS = ["创作", "学习", "复盘", "长期记忆"];
const CLOUD_WORDS = ["复杂视觉", "三维重建", "多模态推理"];
const LOOP = ["身体经验", "本地记忆", "云端能力", "回到行动"];

export default function ThreeForms({ step }: ChapterStepProps) {
  return (
    <div className="tf-root">
      <div className="tf-grid" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="tf-scene tf-title">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            THREE FORMS · ONE SUBJECT
          </Reveal>
          <Reveal kind="blur" duration={880} className="tf-title-main serif-cn">
            同一个智械宝贝，
            <br />
            可以有不同在场方式。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="tf-scene tf-body">
          <div className="tf-copy">
            <Reveal kind="fall" duration={520} className="tf-kicker mono">
              ENTITY SIDE
            </Reveal>
            <Reveal kind="blur" duration={820} className="tf-copy-title serif-cn">
              实体端：
              <br />
              身体在场。
            </Reveal>
          </div>
          <Reveal kind="scale" duration={740} className="tf-media-frame">
            <video src={ROBOT} autoPlay muted loop playsInline />
            <span className="tf-media-label mono">VIDEO / IMAGE SLOT · 可替换真实素材</span>
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="tf-scene tf-keywords">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            BODY FEEDBACK
          </Reveal>
          <div className="tf-key-row">
            {BODY_WORDS.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={560}
                delay={i * 160}
                className="tf-key-card"
              >
                <span className="tf-key-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="tf-scene tf-desktop">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            DESKTOP · LOCAL MOTHER MACHINE
          </Reveal>
          <div className="tf-desktop-frame">
            <Reveal kind="wipe-r" duration={680} className="tf-window">
              <span className="tf-window-bar" />
              <strong className="serif-cn">长期记忆</strong>
              <span>身份 / 关系 / 工作上下文</span>
            </Reveal>
            <Reveal kind="scale" duration={720} delay={280} className="tf-local-core">
              LOCAL
              <br />
              CORE
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="tf-scene tf-keywords">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            DESKTOP WORK
          </Reveal>
          <div className="tf-key-row tf-key-row-four">
            {DESK_WORDS.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={520}
                delay={i * 120}
                className="tf-key-card"
              >
                <span className="tf-key-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="tf-scene tf-cloud">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            CLOUD COMPUTE
          </Reveal>
          <Reveal kind="blur" duration={780} className="tf-cloud-title serif-cn">
            云端负责重计算。
          </Reveal>
          <div className="tf-cloud-stack">
            {CLOUD_WORDS.map((item, i) => (
              <Reveal
                key={item}
                kind="wipe-r"
                duration={560}
                delay={i * 150}
                className="tf-cloud-line"
              >
                <span className="tf-cloud-pulse" />
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 6}>
        <section className="tf-scene tf-exo">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            CLOUD IS NOT SOUL
          </Reveal>
          <div className="tf-exo-diagram">
            <Reveal kind="scale" duration={700} className="tf-soul">
              本地主体
            </Reveal>
            <Reveal kind="wipe-r" duration={660} delay={240} className="tf-exo-shell">
              能力外骨骼
            </Reveal>
          </div>
          <Reveal kind="rise" duration={620} delay={620} className="tf-exo-note">
            云端借力，但不替代记忆、关系和主体连续性。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 7}>
        <section className="tf-scene tf-loop">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            CLOSED LOOP
          </Reveal>
          <div className="tf-loop-stage">
            {LOOP.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={540}
                delay={i * 130}
                className={`tf-loop-node tf-loop-node-${i}`}
              >
                {item}
              </Reveal>
            ))}
            <svg viewBox="0 0 820 460" className="tf-loop-svg" aria-hidden>
              <path d="M410 72 C 690 70, 760 316, 530 394 C 410 436, 144 392, 92 226 C 54 104, 176 64, 410 72" />
            </svg>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 8}>
        <section className="tf-scene tf-final">
          <Reveal kind="fall" duration={520} className="tf-kicker mono">
            WHAT MUST CONTINUE
          </Reveal>
          <Reveal kind="blur" duration={860} className="tf-final-title serif-cn">
            身体可以变化，
            <br />
            轨迹必须连续。
          </Reveal>
          <div className="tf-final-tags">
            {["记忆", "关系", "成长轨迹"].map((item, i) => (
              <Reveal
                key={item}
                kind="rise"
                duration={540}
                delay={420 + i * 140}
                className="tf-final-tag"
              >
                {item}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>
    </div>
  );
}
