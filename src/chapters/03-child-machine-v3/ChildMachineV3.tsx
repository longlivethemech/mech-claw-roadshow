import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./ChildMachineV3.css";

const TURING = `${import.meta.env.BASE_URL}assets/alan-turing-1951.jpg`;
const GROWTH = ["环境", "反馈", "时间"];
const TEACHABLE = [
  { phrase: "别挡路", result: "理解空间边界" },
  { phrase: "先充电", result: "形成自我维护" },
  { phrase: "拿不动就求助", result: "学会请求协作" },
];

function OriginPaper() {
  return (
    <div className="cm3-paper" aria-hidden>
      <span className="cm3-paper-year">1950</span>
      <strong>Child Machine</strong>
      <span>先造一台能学的机器</span>
    </div>
  );
}

function GrowthLoop() {
  return (
    <div className="cm3-loop-stage" aria-hidden>
      <svg className="cm3-loop-svg" viewBox="0 0 840 460">
        <path d="M420 82 C642 82,752 232,650 346 C546 462,306 426,210 316 C102 194,196 76,420 82" />
      </svg>
      {GROWTH.map((item, index) => (
        <span key={item} className={`cm3-loop-node cm3-loop-node-${index}`}>
          {item}
        </span>
      ))}
      <span className="cm3-loop-core serif-cn">长大</span>
    </div>
  );
}

function TrainerScene() {
  return (
    <div className="cm3-trainer-scene" aria-hidden>
      <div className="cm3-human">
        <span className="cm3-human-head" />
        <span className="cm3-human-body" />
        <span className="cm3-human-arm" />
      </div>
      <div className="cm3-robot">
        <span className="cm3-robot-eye" />
      </div>
      <div className="cm3-feedback-card">
        <strong>反馈</strong>
        <span>不是工程调参，是生活里的教导</span>
      </div>
      <svg className="cm3-feedback-line" viewBox="0 0 720 260">
        <path d="M146 116 C260 40,446 42,560 132" />
      </svg>
    </div>
  );
}

export default function ChildMachineV3({ step }: ChapterStepProps) {
  return (
    <div className="cm3-root">
      <div className="cm3-grid" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="cm3-scene cm3-origin">
          <div className="cm3-origin-copy">
            <Reveal kind="fall" duration={520} className="cm3-kicker mono">
              ORIGIN · ALAN TURING
            </Reveal>
            <Reveal kind="blur" duration={860} className="cm3-origin-title serif-cn">
              Child Machine
            </Reveal>
            <Reveal kind="rise" duration={640} delay={300} className="cm3-origin-note">
              图灵给出的提示很直接。
            </Reveal>
          </div>
          <Reveal kind="scale" duration={760} delay={120} className="cm3-turing">
            <img src={TURING} alt="Alan Turing" />
            <OriginPaper />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="cm3-scene cm3-not-adult">
          <Reveal kind="fall" duration={520} className="cm3-kicker mono">
            NOT BORN ADULT
          </Reveal>
          <div className="cm3-brain-row">
            <Reveal kind="wipe-r" duration={680} className="cm3-brain cm3-brain-adult">
              <span className="cm3-brain-shell" />
              <strong className="serif-cn">成人出厂</strong>
              <em>一次性完美能力</em>
            </Reveal>
            <Reveal kind="tight" duration={680} delay={220} className="cm3-cross">
              不是
            </Reveal>
            <Reveal kind="scale" duration={720} delay={360} className="cm3-brain cm3-brain-child">
              <span className="cm3-brain-seed" />
              <strong className="serif-cn">可以慢慢教会</strong>
              <em>在环境、反馈和时间里长大</em>
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="cm3-scene cm3-growth">
          <Reveal kind="fall" duration={520} className="cm3-kicker mono">
            EDUCATION PROCESS
          </Reveal>
          <Reveal kind="blur" duration={820} className="cm3-growth-title serif-cn">
            在环境、反馈和时间里长大。
          </Reveal>
          <Reveal kind="scale" duration={760} delay={260} className="cm3-loop-wrap">
            <GrowthLoop />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="cm3-scene cm3-trainer">
          <div className="cm3-trainer-copy">
            <Reveal kind="fall" duration={520} className="cm3-kicker mono">
              USER AS TRAINER
            </Reveal>
            <Reveal kind="blur" duration={820} className="cm3-trainer-title serif-cn">
              用户不是工程师，
              <br />
              但可以是训练员。
            </Reveal>
          </div>
          <Reveal kind="wipe-r" duration={760} className="cm3-trainer-wrap">
            <TrainerScene />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="cm3-scene cm3-teachable">
          <Reveal kind="fall" duration={520} className="cm3-kicker mono">
            TEACHABLE EPISODES
          </Reveal>
          <div className="cm3-episode-row">
            {TEACHABLE.map((item, index) => (
              <Reveal
                key={item.phrase}
                kind="scale"
                duration={560}
                delay={index * 140}
                className="cm3-episode"
              >
                <strong className="serif-cn">{item.phrase}</strong>
                <span>{item.result}</span>
              </Reveal>
            ))}
          </div>
          <Reveal kind="rise" duration={620} delay={620} className="cm3-episode-line serif-cn">
            这不是一句命令，是训练片段。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="cm3-scene cm3-final">
          <Reveal kind="fall" duration={520} className="cm3-kicker mono">
            EMBODIED CHILD MACHINE
          </Reveal>
          <Reveal kind="blur" duration={880} className="cm3-final-title serif-cn">
            把 Child Machine
            <br />
            带进具身智能时代。
          </Reveal>
          <Reveal kind="rise" duration={640} delay={430} className="cm3-final-note">
            从能学的机器，到会在生活里积累经验的身体。
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
