import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./ProductDefinition.css";

const ROCKY = `${import.meta.env.BASE_URL}assets/rocky-project-hail-mary.webp`;
const NOTS = ["聊天 AI + 外壳", "固定脚本宠物", "任务 agent"];
const MEMORY = ["人", "空间", "动作", "任务", "共同经历", "关系"];
const FORMS = ["实体端", "桌面端", "云端"];

export default function ProductDefinition({ step }: ChapterStepProps) {
  return (
    <div className="pd-root">
      <div className="pd-grid" aria-hidden />
      <div className="pd-glow" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="pd-scene pd-question">
          <div className="pd-question-copy">
            <Reveal kind="fall" duration={520} className="pd-kicker mono">
              PRODUCT DEFINITION
            </Reveal>
            <Reveal kind="blur" duration={900} className="pd-question-title serif-cn">
              到底什么是
              <br />
              智械宝贝？
            </Reveal>
            <Reveal kind="rise" duration={620} delay={360} className="pd-rocky-lead">
              可以先想象电影里的 Rocky。
            </Reveal>
            <Reveal kind="wipe-r" duration={700} delay={620} className="pd-rocky-card">
              <span className="pd-rocky-tag mono">PROJECT HAIL MARY · ROCKY</span>
              <strong className="serif-cn">
                一个外星生命，不像人、没有人类表情；
                <br />
                但它的形态让“搭档”变得可信。
              </strong>
            </Reveal>
          </div>
          <Reveal kind="scale" duration={760} delay={420} className="pd-hero-object">
            <img src={ROCKY} alt="电影 Project Hail Mary 中 Rocky 的形态参考" />
            <span className="pd-object-ring" aria-hidden />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="pd-scene pd-nots">
          <Reveal kind="fall" duration={520} className="pd-kicker mono">
            REMOVE OLD CATEGORIES
          </Reveal>
          <div className="pd-nots-stack">
            {NOTS.map((item, i) => (
              <Reveal
                key={item}
                kind="wipe-r"
                duration={560}
                delay={i * 160}
                className="pd-not-line"
              >
                <span className="pd-not-mark" />
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="pd-scene pd-definition">
          <Reveal kind="fall" duration={520} className="pd-kicker mono">
            BETTER WORDS
          </Reveal>
          <Reveal kind="blur" duration={920} className="pd-definition-title serif-cn">
            有身体的、
            <br />
            正在形成中的
            <br />
            智能主体。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="pd-scene pd-body">
          <div className="pd-body-copy">
            <Reveal kind="fall" duration={520} className="pd-kicker mono">
              BODY IS NOT SHELL
            </Reveal>
            <Reveal kind="blur" duration={860} className="pd-body-title serif-cn">
              身体让智能体
              <br />
              被真实世界碰到。
            </Reveal>
          </div>
          <Reveal kind="scale" duration={740} className="pd-desk">
            <span className="pd-desk-grid" />
            <span className="pd-bot" aria-hidden>
              <span className="pd-bot-core" />
              <span className="pd-leg pd-leg-0" />
              <span className="pd-leg pd-leg-1" />
              <span className="pd-leg pd-leg-2" />
              <span className="pd-leg pd-leg-3" />
              <span className="pd-leg pd-leg-4" />
              <span className="pd-leg pd-leg-5" />
            </span>
            <span className="pd-obstacle">空间限制</span>
            <span className="pd-contact-wave" />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="pd-scene pd-error">
          <Reveal kind="fall" duration={520} className="pd-kicker mono">
            REAL FEEDBACK
          </Reveal>
          <div className="pd-error-flow">
            {["走错", "卡住", "修正", "记住"].map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={560}
                delay={i * 170}
                className={`pd-error-step pd-error-step-${i}`}
              >
                <span className="pd-error-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
            <span className="pd-error-line" aria-hidden />
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="pd-scene pd-memory">
          <Reveal kind="fall" duration={520} className="pd-kicker mono">
            MEMORY IS MORE THAN CHAT
          </Reveal>
          <Reveal kind="blur" duration={820} className="pd-memory-title serif-cn">
            它记住的不是聊天记录。
          </Reveal>
          <div className="pd-memory-graph" aria-hidden>
            <span className="pd-memory-core">记忆</span>
            {MEMORY.map((item, i) => (
              <span key={item} className={`pd-memory-node pd-memory-node-${i}`}>
                {item}
              </span>
            ))}
            <svg viewBox="0 0 760 500" className="pd-memory-lines">
              <path d="M380 250 L380 70" />
              <path d="M380 250 L620 148" />
              <path d="M380 250 L628 350" />
              <path d="M380 250 L380 430" />
              <path d="M380 250 L132 350" />
              <path d="M380 250 L140 148" />
            </svg>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 6}>
        <section className="pd-scene pd-continuity">
          <Reveal kind="fall" duration={520} className="pd-kicker mono">
            SUBJECT CONTINUITY
          </Reveal>
          <Reveal kind="blur" duration={820} className="pd-cont-title serif-cn">
            身体可以变化，
            <br />
            主体必须连续。
          </Reveal>
          <div className="pd-body-chain" aria-hidden>
            {["六足", "屏幕", "口袋体"].map((item, i) => (
              <span key={item} className={`pd-body-node pd-body-node-${i}`}>
                {item}
              </span>
            ))}
            <span className="pd-soul-core">同一记忆</span>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 7}>
        <section className="pd-scene pd-forms">
          <Reveal kind="fall" duration={520} className="pd-kicker mono">
            PRODUCT STRUCTURE
          </Reveal>
          <Reveal kind="blur" duration={780} className="pd-forms-title serif-cn">
            一个主体，
            <br />
            三种在场方式。
          </Reveal>
          <div className="pd-forms-row">
            {FORMS.map((item, i) => (
              <Reveal
                key={item}
                kind="rise"
                duration={560}
                delay={i * 160}
                className="pd-form-card"
              >
                <span className="pd-form-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>
    </div>
  );
}
