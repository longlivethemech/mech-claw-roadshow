import type { SyntheticEvent } from "react";
import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./FirstUsers.css";

const GROUPS = ["AI 原住民", "机器人爱好者", "maker", "创作者", "工程师", "学生"];
const PLACES = ["桌面", "电脑", "户外", "创作现场"];
const INPUTS = ["时间", "反馈", "创造力"];
const COMMUNITY_IMAGE = `${import.meta.env.BASE_URL}assets/zhixie-community-group.jpg`;
const COMMUNITY_VIDEO = `${import.meta.env.BASE_URL}video/zhixie-community-clip.mp4`;

function hideMissingMedia(e: SyntheticEvent<HTMLImageElement | HTMLVideoElement>) {
  e.currentTarget.classList.add("is-missing");
}

export default function FirstUsers({ step }: ChapterStepProps) {
  return (
    <div className="fu-root">
      <div className="fu-grid" aria-hidden />
      <div className="fu-radar" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="fu-scene fu-entry">
          <Reveal kind="fall" duration={520} className="fu-kicker mono">
            FIRST USERS
          </Reveal>
          <Reveal kind="blur" duration={860} className="fu-not-title serif-cn">
            第一批用户，
            <br />
            是年轻共创者。
          </Reveal>
          <Reveal kind="rise" duration={620} delay={460} className="fu-not-sub">
            他们不是被动消费者，而是愿意参与塑形的人。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="fu-scene fu-co">
          <div className="fu-co-copy">
            <Reveal kind="fall" duration={520} className="fu-kicker mono">
              CO-CREATORS
            </Reveal>
            <Reveal kind="blur" duration={820} className="fu-co-title serif-cn">
              愿意投入时间、
              <br />
              反馈和创造力。
            </Reveal>
          </div>
          <div className="fu-community-board">
            <Reveal kind="scale" duration={560} delay={180} className="fu-media-slot fu-media-video">
              <video src={COMMUNITY_VIDEO} autoPlay muted loop playsInline onError={hideMissingMedia} />
            </Reveal>
            <Reveal kind="scale" duration={560} delay={340} className="fu-media-slot fu-media-image">
              <img src={COMMUNITY_IMAGE} alt="一群智械宝贝的群像图占位" onError={hideMissingMedia} />
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="fu-scene fu-wall">
          <Reveal kind="fall" duration={520} className="fu-kicker mono">
            EARLY COMMUNITY
          </Reveal>
          <div className="fu-group-wall">
            {GROUPS.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={520}
                delay={i * 110}
                className="fu-group-card"
              >
                <span className="fu-group-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="fu-scene fu-need">
          <Reveal kind="fall" duration={520} className="fu-kicker mono">
            WHAT THEY WANT
          </Reveal>
          <div className="fu-need-split">
            <Reveal kind="wipe-r" duration={620} className="fu-need-card fu-need-muted">
              <span className="fu-card-tag mono">不是只要</span>
              <strong className="serif-cn">更快完成任务</strong>
              <span className="fu-need-line" />
            </Reveal>
            <Reveal kind="scale" duration={760} delay={260} className="fu-need-card fu-need-strong">
              <span className="fu-card-tag mono">真正想要</span>
              <strong className="serif-cn">进入真实生活的伙伴</strong>
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="fu-scene fu-places">
          <Reveal kind="fall" duration={520} className="fu-kicker mono">
            CONTINUOUS LIFE
          </Reveal>
          <Reveal kind="blur" duration={780} className="fu-places-title serif-cn">
            同一套记忆和关系，
            <br />
            穿过不同生活场景。
          </Reveal>
          <div className="fu-place-strip">
            {PLACES.map((item, i) => (
              <Reveal
                key={item}
                kind="rise"
                duration={520}
                delay={i * 120}
                className="fu-place-card"
              >
                <span className="fu-place-dot" />
                <strong>{item}</strong>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="fu-scene fu-relation">
          <Reveal kind="fall" duration={520} className="fu-kicker mono">
            NOT BUY AND USE
          </Reveal>
          <div className="fu-input-loop">
            {INPUTS.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={560}
                delay={i * 150}
                className="fu-input-card"
              >
                <span className="fu-input-index mono">0{i + 1}</span>
                <strong>{item}</strong>
              </Reveal>
            ))}
            <svg viewBox="0 0 900 280" className="fu-loop-svg" aria-hidden>
              <path d="M116 144 C 260 40, 640 40, 784 144 C 640 244, 260 244, 116 144" />
            </svg>
          </div>
          <Reveal kind="blur" duration={820} delay={520} className="fu-relation-title serif-cn">
            一段共同生成的关系。
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
