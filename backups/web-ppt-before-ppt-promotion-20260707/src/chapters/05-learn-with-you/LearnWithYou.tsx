import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./LearnWithYou.css";

const EXPERIENCES = ["空间", "限制", "协作", "失败", "改进"];
const TASKS = [
  { label: "桌脚绕行", note: "不再撞上同一个位置" },
  { label: "电量不足", note: "先回去充电" },
  { label: "拿不动", note: "主动请求帮助" },
];

function ChatVsWorld() {
  return (
    <div className="lwy-chat-world" aria-hidden>
      <div className="lwy-chat-stack">
        <span>好的，我明白了。</span>
        <span>我可以帮你总结。</span>
        <span>下一步建议是...</span>
      </div>
      <div className="lwy-arrow">转成</div>
      <div className="lwy-world-stack">
        {EXPERIENCES.map((item, index) => (
          <span key={item} className={`lwy-world-chip lwy-world-chip-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function SpaceMemory() {
  return (
    <div className="lwy-space-map" aria-hidden>
      <div className="lwy-room lwy-room-desk">桌面</div>
      <div className="lwy-room lwy-room-door">门</div>
      <div className="lwy-room lwy-room-charge">充电</div>
      <div className="lwy-obstacle lwy-obstacle-a" />
      <div className="lwy-obstacle lwy-obstacle-b" />
      <svg viewBox="0 0 1120 430">
        <path d="M110 320 C250 230,380 270,470 200 C560 130,654 144,746 222 C832 294,910 292,1010 116" />
      </svg>
      <span className="lwy-robot-dot" />
      <span className="lwy-map-label lwy-map-label-a">第一次走过</span>
      <span className="lwy-map-label lwy-map-label-b">下一次会避开</span>
    </div>
  );
}

function ConstraintTasks() {
  return (
    <div className="lwy-task-board">
      {TASKS.map((item, index) => (
        <Reveal
          key={item.label}
          kind="scale"
          duration={560}
          delay={index * 150}
          className="lwy-task"
        >
          <span className="lwy-task-index mono">0{index + 1}</span>
          <strong>{item.label}</strong>
          <em>{item.note}</em>
        </Reveal>
      ))}
    </div>
  );
}

function GrowthTrace() {
  return (
    <div className="lwy-growth-trace" aria-hidden>
      <span className="lwy-trace-line" />
      <div className="lwy-trace-point lwy-trace-point-a">
        <strong>今天</strong>
        <span>教它避开桌脚</span>
      </div>
      <div className="lwy-trace-point lwy-trace-point-b">
        <strong>明天</strong>
        <span>它走得更稳</span>
      </div>
      <div className="lwy-trace-point lwy-trace-point-c">
        <strong>以后</strong>
        <span>留下共同经验</span>
      </div>
    </div>
  );
}

export default function LearnWithYou({ step }: ChapterStepProps) {
  return (
    <div className="lwy-root">
      <div className="lwy-grid" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="lwy-scene lwy-chat">
          <Reveal kind="fall" duration={520} className="lwy-kicker mono">
            NOT JUST CHAT HISTORY
          </Reveal>
          <Reveal kind="blur" duration={840} className="lwy-title serif-cn">
            积累的不是一串回复。
          </Reveal>
          <Reveal kind="wipe-r" duration={760} delay={260} className="lwy-chat-world-wrap">
            <ChatVsWorld />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="lwy-scene lwy-space">
          <div className="lwy-space-copy">
            <Reveal kind="fall" duration={520} className="lwy-kicker mono">
              SPATIAL EXPERIENCE
            </Reveal>
            <Reveal kind="blur" duration={820} className="lwy-space-title serif-cn">
              它开始理解空间。
            </Reveal>
          </div>
          <Reveal kind="scale" duration={760} className="lwy-space-wrap">
            <SpaceMemory />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="lwy-scene lwy-limits">
          <Reveal kind="fall" duration={520} className="lwy-kicker mono">
            LIMITS BECOME BEHAVIOR
          </Reveal>
          <Reveal kind="blur" duration={820} className="lwy-limits-title serif-cn">
            限制不是失败，
            <br />
            是下次怎么做。
          </Reveal>
          <ConstraintTasks />
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="lwy-scene lwy-final">
          <Reveal kind="fall" duration={520} className="lwy-kicker mono">
            GROWING WITH YOU
          </Reveal>
          <Reveal kind="blur" duration={860} className="lwy-final-title serif-cn">
            和你一起长大的
            <br />
            硅基伙伴。
          </Reveal>
          <Reveal kind="scale" duration={760} delay={260} className="lwy-growth-wrap">
            <GrowthTrace />
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
