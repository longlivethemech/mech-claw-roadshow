import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./DailyEntry.css";

const ROBOT = `${import.meta.env.BASE_URL}video/robot-hello.mp4`;

const PRINCIPLES = ["小型", "低成本", "高频使用", "可恢复"];
const HOME_EVENTS = ["桌面", "充电", "绕行", "求助"];

function RouteSwitch() {
  return (
    <svg className="de-route" viewBox="0 0 1080 420" aria-hidden>
      <path className="de-route-old" d="M80 300 C260 122,520 112,742 184 C858 222,944 206,1010 112" />
      <path className="de-route-new" d="M80 300 C258 280,406 322,536 296 C684 266,746 180,844 146" />
      <g className="de-route-gate">
        <rect x="690" y="78" width="118" height="210" rx="12" />
        <text x="749" y="322">高成本路线</text>
      </g>
      <g className="de-route-small">
        <circle cx="844" cy="146" r="20" />
        <path d="M832 146 H856 M844 134 V158" />
        <text x="786" y="196">低成本入口</text>
      </g>
      <text className="de-route-label" x="76" y="346">从这里开始</text>
      <text className="de-route-label" x="864" y="92">一次到位</text>
    </svg>
  );
}

function BodyScale() {
  return (
    <div className="de-scale-stage" aria-hidden>
      <div className="de-scale-lane de-scale-lane-heavy">
        <span className="de-heavy-body" />
        <span className="de-heavy-arm de-heavy-arm-a" />
        <span className="de-heavy-arm de-heavy-arm-b" />
        <strong>大型机器人</strong>
        <em>昂贵 / 场地 / 工程调试</em>
      </div>
      <div className="de-scale-lane de-scale-lane-small">
        <span className="de-small-body" />
        <span className="de-small-eye" />
        <strong>小型身体</strong>
        <em>先进入生活，先获得反馈</em>
      </div>
    </div>
  );
}

function HomePlan() {
  return (
    <div className="de-home-plan" aria-hidden>
      <div className="de-room de-room-desk">
        <span>桌面</span>
      </div>
      <div className="de-room de-room-charge">
        <span>充电</span>
      </div>
      <div className="de-room de-room-person">
        <span>人</span>
      </div>
      <div className="de-path de-path-a" />
      <div className="de-path de-path-b" />
      <span className="de-home-robot" />
      {HOME_EVENTS.map((item, index) => (
        <span key={item} className={`de-home-pin de-home-pin-${index}`}>
          {item}
        </span>
      ))}
    </div>
  );
}

export default function DailyEntry({ step }: ChapterStepProps) {
  return (
    <div className="de-root">
      <div className="de-grid" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="de-scene de-opening">
          <Reveal kind="fall" duration={520} className="de-kicker mono">
            CHANGE THE ROUTE
          </Reveal>
          <Reveal kind="blur" duration={860} className="de-title serif-cn">
            智械宝贝想换一条路。
          </Reveal>
          <Reveal kind="scale" duration={760} delay={220} className="de-route-wrap">
            <RouteSwitch />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="de-scene de-route-scene">
          <div className="de-copy">
            <Reveal kind="fall" duration={520} className="de-kicker mono">
              NOT FROM GIANT ROBOTS
            </Reveal>
            <Reveal kind="blur" duration={820} className="de-copy-title serif-cn">
              不从昂贵的大型机器人开始。
            </Reveal>
            <Reveal kind="rise" duration={620} delay={360} className="de-copy-note">
              也不假装一开始就解决所有现实世界问题。
            </Reveal>
          </div>
          <Reveal kind="wipe-r" duration={760} delay={160} className="de-scale-wrap">
            <BodyScale />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="de-scene de-principles">
          <Reveal kind="fall" duration={520} className="de-kicker mono">
            START SMALL ENOUGH TO LEARN
          </Reveal>
          <div className="de-principle-row">
            {PRINCIPLES.map((item, index) => (
              <Reveal
                key={item}
                kind="scale"
                duration={560}
                delay={index * 120}
                className="de-principle"
              >
                <span className="de-principle-index mono">0{index + 1}</span>
                <strong className="serif-cn">{item}</strong>
              </Reveal>
            ))}
          </div>
          <Reveal kind="rise" duration={620} delay={620} className="de-principle-line serif-cn">
            先让机器有足够多、足够便宜的真实互动。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="de-scene de-life">
          <div className="de-life-copy">
            <Reveal kind="fall" duration={520} className="de-kicker mono">
              ENTER DAILY LIFE
            </Reveal>
            <Reveal kind="blur" duration={820} className="de-life-title serif-cn">
              放进普通人的
              <br />
              日常生活。
            </Reveal>
          </div>
          <Reveal kind="scale" duration={760} className="de-video-frame">
            <video src={ROBOT} autoPlay muted loop playsInline />
            <span>真实身体先在场</span>
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="de-scene de-home">
          <Reveal kind="fall" duration={520} className="de-kicker mono">
            HOME IS THE TRAINING GROUND
          </Reveal>
          <Reveal kind="blur" duration={820} className="de-home-title serif-cn">
            家不是展示场景。
            <br />
            学习发生在日常里。
          </Reveal>
          <Reveal kind="wipe-r" duration={760} delay={260} className="de-home-wrap">
            <HomePlan />
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
