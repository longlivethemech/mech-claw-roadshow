import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

const HERO = `${import.meta.env.BASE_URL}img/mechclaw-hero.png`;

const TASKS = ["写作", "代码", "搜索", "总结", "日程", "执行"];

const PRACTICES = [
  { label: "学习", value: 42 },
  { label: "判断", value: 34 },
  { label: "动手", value: 28 },
  { label: "关系", value: 39 },
];

/**
 * 01 · coldopen — 能力代管（6 steps）
 * A: AI task intake → B: delegation question → C: human practice dims
 * → D: anti-outsourcing stance → E: product reveal.
 */
export default function Coldopen({ step }: ChapterStepProps) {
  const at = (n: number) => step >= n;

  return (
    <div className="co-root">
      <div className="co-grid" aria-hidden />
      <div className="co-scan" aria-hidden />

      <SceneFade active={step <= 1}>
        <section className="co-scene co-intake">
          <div className="co-kicker mono">AGENT INTAKE</div>
          <Reveal kind="blur" duration={760} className="co-hero serif-cn">
            AI 正在变得越来越会帮忙。
          </Reveal>
          <div className="co-task-machine" aria-hidden>
            <div className="co-task-lane">
              {TASKS.map((task, i) => (
                <span
                  key={task}
                  className={`co-task-pill co-task-pill-${i}`}
                >
                  {task}
                </span>
              ))}
            </div>
            <div className="co-machine-core">
              <span className="co-core-label mono">MODEL</span>
              <span className="co-core-line" />
              <span className="co-core-line co-core-line-short" />
              <span className="co-core-line co-core-line-mid" />
            </div>
            <div className="co-output-stack">
              <span>DONE</span>
              <span>DONE</span>
              <span>DONE</span>
            </div>
          </div>

          {at(1) && (
            <Reveal kind="rise" duration={640} className="co-caption">
              写文档、查资料、写代码、总结、规划、执行，它都能接过去。
            </Reveal>
          )}
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="co-scene co-question">
          <div className="co-question-frame">
            <Reveal kind="fall" duration={520} className="co-kicker mono">
              DELEGATION LIMIT
            </Reveal>
            <Reveal
              kind="blur"
              duration={780}
              className="co-question-text serif-cn"
            >
              如果一切都被代劳，
              <br />
              人还在练习什么？
            </Reveal>
          </div>
          <div className="co-handoff" aria-hidden>
            <span className="co-human-node">HUMAN</span>
            <svg viewBox="0 0 780 160" className="co-handoff-svg" role="img">
              <path
                className="co-handoff-path"
                d="M40 80 C 210 10, 340 10, 500 80 S 660 150, 740 80"
              />
              <path
                className="co-handoff-path co-handoff-path-ghost"
                d="M40 80 C 210 150, 340 150, 500 80 S 660 10, 740 80"
              />
            </svg>
            <span className="co-agent-node">AGENT</span>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="co-scene co-practice">
          <Reveal kind="fall" duration={520} className="co-kicker mono">
            HUMAN PRACTICE
          </Reveal>
          <Reveal
            kind="rise"
            duration={620}
            className="co-practice-title serif-cn"
          >
            这些能力不会自动保鲜。
          </Reveal>
          <div className="co-practice-board">
            {PRACTICES.map((item, i) => (
              <Reveal
                key={item.label}
                kind="wipe-r"
                duration={620}
                delay={i * 120}
                className="co-practice-row"
              >
                <span className="co-practice-label">{item.label}</span>
                <span className="co-practice-meter">
                  <span
                    className="co-practice-fill"
                    style={{ width: `${item.value}%` }}
                  />
                </span>
                <span className="co-practice-note mono">少练习</span>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="co-scene co-stance">
          <Reveal kind="fall" duration={520} className="co-kicker mono">
            POSITION
          </Reveal>
          <div className="co-stance-split">
            <Reveal kind="scale" duration={620} className="co-stance-panel">
              <span className="co-panel-tag mono">不是反对</span>
              <strong>AI</strong>
              <span>便利</span>
            </Reveal>
            <Reveal
              kind="scale"
              duration={620}
              delay={180}
              className="co-stance-panel co-stance-panel-strong"
            >
              <span className="co-panel-tag mono">真正反对</span>
              <strong>能力代管</strong>
              <span>关系代管 · 生活代管</span>
            </Reveal>
          </div>
          <Reveal
            kind="rise"
            duration={640}
            delay={460}
            className="co-stance-line serif-cn"
          >
            机器越强，人越不能只剩确认按钮。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step >= 5}>
        <section className="co-scene co-reveal">
          <div className="co-reveal-copy">
            <Reveal kind="fall" duration={520} className="co-kicker mono">
              ZHIXIE BAOBEI
            </Reveal>
            <Reveal kind="blur" duration={760} className="co-product-name serif-cn">
              智械宝贝
            </Reveal>
            <Reveal
              kind="rise"
              duration={620}
              delay={180}
              className="co-product-line"
            >
              有人类辅导的自我学习机器人
            </Reveal>
            <Reveal
              kind="rise"
              duration={620}
              delay={360}
              className="co-slogan serif-cn"
            >
              不是替你生活，
              <br />
              而是把你带回行动。
            </Reveal>
          </div>
          <Reveal
            kind="scale"
            duration={780}
            delay={160}
            className="co-product-stage"
          >
            <img
              className="co-product-img"
              src={HERO}
              alt="智械宝贝小型机械体概念图"
            />
            <div className="co-product-ring" aria-hidden />
            <div className="co-product-tags">
              <span>身体</span>
              <span>记忆</span>
              <span>关系</span>
              <span>行动</span>
            </div>
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
