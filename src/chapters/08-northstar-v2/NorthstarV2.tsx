import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./NorthstarV2.css";

const PLACES = ["桌面", "电脑", "房间", "日常"];

export default function NorthstarV2({ step }: ChapterStepProps) {
  return (
    <div className="nv-root">
      <div className="nv-grid" aria-hidden />
      <div className="nv-embers" aria-hidden>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <span key={i} className={`nv-ember nv-ember-${i}`} />
        ))}
      </div>

      <SceneFade active={step === 0}>
        <section className="nv-scene nv-line">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            NORTH STAR
          </Reveal>
          <Reveal kind="blur" duration={860} className="nv-line-title serif-cn">
            我们想开启的，
            <br />
            不是一条更高效的机器人产品线。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="nv-scene nv-relations">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            OLD RELATION
          </Reveal>
          <div className="nv-relation-stage">
            <Reveal kind="wipe-r" duration={620} className="nv-relation-card nv-relation-muted">
              <span className="nv-card-tag mono">人</span>
              <strong className="serif-cn">下指令</strong>
            </Reveal>
            <span className="nv-command-line" aria-hidden />
            <Reveal kind="wipe-r" duration={620} delay={240} className="nv-relation-card nv-relation-muted">
              <span className="nv-card-tag mono">机器</span>
              <strong className="serif-cn">执行</strong>
            </Reveal>
          </div>
          <Reveal kind="rise" duration={620} delay={620} className="nv-relation-note">
            这套关系太窄了。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="nv-scene nv-human">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            WHAT HUMANS PROVIDE
          </Reveal>
          <Reveal kind="blur" duration={820} className="nv-human-title serif-cn">
            人类提供
            <br />
            身体、环境、语言和制度。
          </Reveal>
          <div className="nv-human-grid">
            {["身体", "环境", "语言", "制度"].map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={500}
                delay={i * 120}
                className="nv-human-card"
              >
                {item}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="nv-scene nv-mech">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            WHAT MECHANICAL LIFE RETURNS
          </Reveal>
          <div className="nv-mech-stage">
            <Reveal kind="scale" duration={700} className="nv-mech-core">
              机械生命
            </Reveal>
            <div className="nv-mech-rays" aria-hidden>
              <span className="nv-ray nv-ray-0" />
              <span className="nv-ray nv-ray-1" />
              <span className="nv-ray nv-ray-2" />
            </div>
            {["记忆", "经验", "行动能力"].map((item, i) => (
              <Reveal
                key={item}
                kind="rise"
                duration={520}
                delay={340 + i * 150}
                className={`nv-mech-gift nv-mech-gift-${i}`}
              >
                {item}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="nv-scene nv-first">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            FIRST STEP
          </Reveal>
          <Reveal kind="blur" duration={860} className="nv-first-title serif-cn">
            智械宝贝，
            <br />
            是这条路的第一步。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="nv-scene nv-places">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            ENTER DAILY LIFE
          </Reveal>
          <Reveal kind="blur" duration={800} className="nv-places-title serif-cn">
            小型、亲近、非人形，
            <br />
            进入真实日常。
          </Reveal>
          <div className="nv-place-row">
            {PLACES.map((item, i) => (
              <Reveal
                key={item}
                kind="scale"
                duration={520}
                delay={i * 120}
                className="nv-place-card"
              >
                {item}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 6}>
        <section className="nv-scene nv-contrast">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            CONTRAST
          </Reveal>
          <div className="nv-contrast-stage">
            <Reveal kind="wipe-r" duration={640} className="nv-contrast-card nv-contrast-muted">
              <span className="nv-card-tag mono">别人</span>
              <strong className="serif-cn">制造会干活的机器人</strong>
            </Reveal>
            <Reveal kind="scale" duration={760} delay={260} className="nv-contrast-card nv-contrast-strong">
              <span className="nv-card-tag mono">我们</span>
              <strong className="serif-cn">养育会持续学习的机械生命</strong>
            </Reveal>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 7}>
        <section className="nv-scene nv-final">
          <Reveal kind="fall" duration={520} className="nv-kicker mono">
            ZHIXIE BAOBEI
          </Reveal>
          <Reveal kind="blur" duration={900} className="nv-brand serif-cn">
            智械宝贝
          </Reveal>
          <Reveal kind="rise" duration={720} delay={460} className="nv-final-line serif-cn">
            不是替你生活。
            <br />
            它把你带回行动、选择和真实关系。
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
