import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./PlatformClose.css";

const LEVERS = ["高频", "低成本", "可恢复"];
const HOMES = ["家 A", "家 B", "家 C", "家 D", "家 E"];

function LearningPlatform() {
  return (
    <div className="pc-platform" aria-hidden>
      <div className="pc-platform-layer pc-platform-layer-a">真实互动</div>
      <div className="pc-platform-layer pc-platform-layer-b">经验沉积</div>
      <div className="pc-platform-layer pc-platform-layer-c">能力更新</div>
      <svg viewBox="0 0 1040 430">
        <path d="M146 310 C296 210,394 220,520 172 C658 120,782 132,904 74" />
        <path d="M146 310 C312 296,430 328,560 286 C700 240,784 256,904 198" />
      </svg>
    </div>
  );
}

function LabToLife() {
  return (
    <div className="pc-lab-life" aria-hidden>
      <div className="pc-lab-box">
        <strong>少数实验室</strong>
        <span>低频 / 昂贵 / 受控</span>
      </div>
      <div className="pc-life-cluster">
        {HOMES.map((item, index) => (
          <span key={item} className={`pc-home pc-home-${index}`}>
            {item}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 1120 430">
        <path d="M250 220 C424 106,616 84,840 160" />
        <path d="M250 220 C474 202,650 250,880 286" />
      </svg>
    </div>
  );
}

function LeverBoard() {
  return (
    <div className="pc-lever-board">
      {LEVERS.map((item, index) => (
        <Reveal
          key={item}
          kind="scale"
          duration={560}
          delay={index * 150}
          className="pc-lever"
        >
          <span className="pc-lever-index mono">0{index + 1}</span>
          <strong className="serif-cn">{item}</strong>
          <em>{index === 0 ? "每天都发生" : index === 1 ? "失败也可承受" : "摔倒后能继续"}</em>
        </Reveal>
      ))}
    </div>
  );
}

function LivingSeed() {
  return (
    <div className="pc-seed-stage" aria-hidden>
      <div className="pc-house">
        <span className="pc-house-roof" />
        <span className="pc-house-body" />
      </div>
      <div className="pc-seed-core serif-cn">智能萌芽</div>
      <svg viewBox="0 0 1180 430">
        <path d="M590 300 C510 230,430 204,330 192" />
        <path d="M590 300 C680 218,778 194,896 178" />
        <path d="M590 300 C584 220,590 156,590 82" />
      </svg>
      <span className="pc-seed-node pc-seed-node-a">动作</span>
      <span className="pc-seed-node pc-seed-node-b">反馈</span>
      <span className="pc-seed-node pc-seed-node-c">记忆</span>
    </div>
  );
}

export default function PlatformClose({ step }: ChapterStepProps) {
  return (
    <div className="pc-root">
      <div className="pc-grid" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="pc-scene pc-platform-scene">
          <div className="pc-copy">
            <Reveal kind="fall" duration={520} className="pc-kicker mono">
              INDUSTRY VALUE
            </Reveal>
            <Reveal kind="blur" duration={840} className="pc-title serif-cn">
              低成本
              <br />
              持续学习平台。
            </Reveal>
          </div>
          <Reveal kind="wipe-r" duration={760} className="pc-platform-wrap">
            <LearningPlatform />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="pc-scene pc-life-scene">
          <Reveal kind="fall" duration={520} className="pc-kicker mono">
            FROM LABS TO LIFE
          </Reveal>
          <Reveal kind="blur" duration={820} className="pc-life-title serif-cn">
            从少数实验室，
            <br />
            走进真实生活。
          </Reveal>
          <Reveal kind="scale" duration={760} delay={260} className="pc-lab-life-wrap">
            <LabToLife />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="pc-scene pc-levers-scene">
          <Reveal kind="fall" duration={520} className="pc-kicker mono">
            THE DATA ENGINE
          </Reveal>
          <Reveal kind="blur" duration={820} className="pc-levers-title serif-cn">
            能力来自可持续的互动。
          </Reveal>
          <LeverBoard />
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="pc-scene pc-final">
          <Reveal kind="fall" duration={520} className="pc-kicker mono">
            CLOSING
          </Reveal>
          <Reveal kind="blur" duration={900} className="pc-final-title serif-cn">
            生活不是背景。
            <br />
            生活是智能萌芽的地方。
          </Reveal>
          <Reveal kind="scale" duration={760} delay={300} className="pc-seed-wrap">
            <LivingSeed />
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
