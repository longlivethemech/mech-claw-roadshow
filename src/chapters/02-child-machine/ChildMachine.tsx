import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./ChildMachine.css";

const TURING = `${import.meta.env.BASE_URL}assets/alan-turing-1951.jpg`;
const LOOP = ["教育", "反馈", "经历", "关系"];
const TRAIL = ["基本能力", "共同经历", "个体差异"];

export default function ChildMachine({ step }: ChapterStepProps) {
  return (
    <div className="cm-root">
      <div className="cm-grid" aria-hidden />
      <div className="cm-orbit" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="cm-scene cm-origin">
          <div className="cm-origin-copy">
            <Reveal kind="fall" duration={560} className="cm-kicker mono">
              ORIGIN POINT · 1950
            </Reveal>
            <Reveal kind="blur" duration={820} className="cm-origin-title serif-cn">
              Child Machine
            </Reveal>
            <Reveal kind="rise" duration={680} delay={260} className="cm-origin-line serif-cn">
              先造一个可教育的孩子程序，
              <br />
              再让它接受教育。
            </Reveal>
            <Reveal kind="rise" duration={620} delay={520} className="cm-paper">
              <span className="cm-paper-title serif-cn">
                Computing Machinery and Intelligence
              </span>
              <span className="cm-paper-meta mono">Alan Turing · 1950</span>
            </Reveal>
          </div>
          <Reveal kind="scale" duration={760} delay={180} className="cm-turing-card">
            <img src={TURING} alt="Alan Turing" />
            <span className="cm-turing-name mono">ALAN TURING</span>
            <span className="cm-turing-year display-en">1950</span>
          </Reveal>
          <div className="cm-origin-formula" aria-hidden>
            <span>child-programme</span>
            <span className="cm-origin-plus">+</span>
            <span>education process</span>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="cm-scene cm-choice">
          <Reveal kind="fall" duration={540} className="cm-kicker mono">
            DESIGN QUESTION
          </Reveal>
          <div className="cm-choice-row">
            <Reveal kind="wipe-r" duration={680} className="cm-choice-card cm-choice-off">
              <span className="cm-choice-tag mono">不直接追求</span>
              <strong className="serif-cn">成人大脑</strong>
              <span>一步到位的完美工具</span>
            </Reveal>
            <span className="cm-choice-arrow mono">TO</span>
            <Reveal kind="scale" duration={760} delay={220} className="cm-choice-card cm-choice-on">
              <span className="cm-choice-tag mono">先构造</span>
              <strong className="serif-cn">孩子大脑</strong>
              <span>让它接受教育</span>
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="cm-scene cm-equation">
          <Reveal kind="fall" duration={520} className="cm-kicker mono">
            TURING SPLIT
          </Reveal>
          <div className="cm-equation-row">
            <Reveal kind="scale" duration={620} className="cm-eq-block">
              <span className="cm-eq-label mono">PART 01</span>
              <strong className="display-en">child-programme</strong>
              <span>可被塑形的初始结构</span>
            </Reveal>
            <Reveal kind="tight" duration={720} delay={240} className="cm-eq-plus">
              +
            </Reveal>
            <Reveal kind="scale" duration={620} delay={360} className="cm-eq-block">
              <span className="cm-eq-label mono">PART 02</span>
              <strong className="display-en">education process</strong>
              <span>持续教育与反馈机制</span>
            </Reveal>
          </div>
          <Reveal kind="rise" duration={620} delay={720} className="cm-eq-note serif-cn">
            重点不是年龄，而是学习结构。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="cm-scene cm-misread">
          <Reveal kind="fall" duration={520} className="cm-kicker mono">
            NOT A MISREADING
          </Reveal>
          <div className="cm-misread-stack">
            <Reveal kind="wipe-r" duration={640} className="cm-misread-line">
              <span className="cm-strike" />
              <strong className="serif-cn">不是儿童玩具</strong>
            </Reveal>
            <Reveal kind="wipe-r" duration={640} delay={180} className="cm-misread-line">
              <span className="cm-strike" />
              <strong className="serif-cn">不是幼稚 AI</strong>
            </Reveal>
          </div>
          <Reveal kind="blur" duration={840} delay={420} className="cm-misread-correct serif-cn">
            是一个能被教育、能从生活中学习的主体。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="cm-scene cm-loop">
          <Reveal kind="fall" duration={520} className="cm-kicker mono">
            HOW INTELLIGENCE FORMS
          </Reveal>
          <Reveal kind="blur" duration={820} className="cm-loop-title serif-cn">
            智能不是一次性造完的。
          </Reveal>
          <div className="cm-loop-stage" aria-hidden>
            {LOOP.map((item, i) => (
              <span key={item} className={`cm-loop-node cm-loop-node-${i}`}>
                {item}
              </span>
            ))}
            <svg className="cm-loop-svg" viewBox="0 0 720 420" role="img">
              <path
                className="cm-loop-path"
                d="M360 74 C 570 72, 648 228, 500 332 C 392 408, 190 376, 128 230 C 76 108, 188 58, 360 74"
              />
            </svg>
            <span className="cm-loop-core serif-cn">形成</span>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="cm-scene cm-translation">
          <Reveal kind="fall" duration={520} className="cm-kicker mono">
            OUR TRANSLATION
          </Reveal>
          <Reveal kind="blur" duration={880} className="cm-translation-main serif-cn">
            有人类辅导的
            <br />
            自我学习机器人
          </Reveal>
          <div className="cm-translation-triad">
            {["自我学习", "人类辅导", "真实反馈"].map((item, i) => (
              <Reveal
                key={item}
                kind="rise"
                duration={560}
                delay={420 + i * 140}
                className="cm-triad-item"
              >
                {item}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 6}>
        <section className="cm-scene cm-product">
          <div className="cm-product-copy">
            <Reveal kind="fall" duration={520} className="cm-kicker mono">
              PRODUCT PRINCIPLE
            </Reveal>
            <Reveal kind="blur" duration={840} className="cm-product-title serif-cn">
              从早期形态进入生活，
              <br />
              在经历里形成差异。
            </Reveal>
          </div>
          <div className="cm-growth-rail">
            {TRAIL.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={620}
                delay={i * 220}
                className="cm-growth-step"
              >
                <span className="cm-growth-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
            <span className="cm-growth-line" aria-hidden />
          </div>
        </section>
      </SceneFade>
    </div>
  );
}
