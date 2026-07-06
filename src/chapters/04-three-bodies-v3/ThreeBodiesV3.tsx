import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./ThreeBodiesV3.css";

const ROBOT = `${import.meta.env.BASE_URL}video/robot-hello.mp4`;
const HERO = `${import.meta.env.BASE_URL}img/mechclaw-hero.png`;

const BODY_PARTS = [
  { key: "digital", label: "数字身体", note: "电脑里协作、记录、执行任务" },
  { key: "physical", label: "物理身体", note: "现实中移动、感知、试错" },
  { key: "compute", label: "外部计算端", note: "支撑复杂视觉和推理" },
];

function NotShell() {
  return (
    <div className="tb3-not-shell" aria-hidden>
      <div className="tb3-monitor">
        <span className="tb3-monitor-bar" />
        <strong>桌面 AI</strong>
      </div>
      <div className="tb3-plus">+</div>
      <div className="tb3-empty-body">
        <span className="tb3-empty-eye" />
        <span className="tb3-empty-wheel tb3-empty-wheel-a" />
        <span className="tb3-empty-wheel tb3-empty-wheel-b" />
      </div>
      <div className="tb3-not-line">不是这样</div>
    </div>
  );
}

function BodyCard({ type }: { type: string }) {
  if (type === "digital") {
    return (
      <div className="tb3-body-visual tb3-digital" aria-hidden>
        <span className="tb3-window-bar" />
        <span className="tb3-window-line tb3-window-line-a" />
        <span className="tb3-window-line tb3-window-line-b" />
        <span className="tb3-window-chip">memory</span>
      </div>
    );
  }

  if (type === "physical") {
    return (
      <div className="tb3-body-visual tb3-physical" aria-hidden>
        <video src={ROBOT} autoPlay muted loop playsInline />
      </div>
    );
  }

  return (
    <div className="tb3-body-visual tb3-compute" aria-hidden>
      <span className="tb3-server tb3-server-a" />
      <span className="tb3-server tb3-server-b" />
      <span className="tb3-server tb3-server-c" />
      <span className="tb3-compute-line tb3-compute-line-a" />
      <span className="tb3-compute-line tb3-compute-line-b" />
    </div>
  );
}

function SharedSubject() {
  return (
    <div className="tb3-subject-stage" aria-hidden>
      <div className="tb3-subject-core serif-cn">同一个主体</div>
      <div className="tb3-subject-node tb3-subject-node-a">数字身体</div>
      <div className="tb3-subject-node tb3-subject-node-b">物理身体</div>
      <div className="tb3-subject-node tb3-subject-node-c">外部计算端</div>
      <svg className="tb3-subject-lines" viewBox="0 0 980 520">
        <path d="M490 260 L214 110 M490 260 L780 110 M490 260 L490 438" />
      </svg>
    </div>
  );
}

export default function ThreeBodiesV3({ step }: ChapterStepProps) {
  return (
    <div className="tb3-root">
      <div className="tb3-grid" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="tb3-scene tb3-deny">
          <div className="tb3-deny-copy">
            <Reveal kind="fall" duration={520} className="tb3-kicker mono">
              NOT AN ADD-ON SHELL
            </Reveal>
            <Reveal kind="blur" duration={820} className="tb3-deny-title serif-cn">
              不是桌面 AI
              <br />
              加机器人外壳。
            </Reveal>
          </div>
          <Reveal kind="wipe-r" duration={760} className="tb3-not-shell-wrap">
            <NotShell />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="tb3-scene tb3-coexist">
          <Reveal kind="fall" duration={520} className="tb3-kicker mono">
            THREE BODIES FROM DAY ONE
          </Reveal>
          <Reveal kind="blur" duration={860} className="tb3-coexist-title serif-cn">
            从一开始，
            <br />
            就是三端共存。
          </Reveal>
          <Reveal kind="scale" duration={760} delay={260} className="tb3-subject-wrap">
            <SharedSubject />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="tb3-scene tb3-body-list">
          <Reveal kind="fall" duration={520} className="tb3-kicker mono">
            DIGITAL / PHYSICAL / COMPUTE
          </Reveal>
          <div className="tb3-card-row">
            {BODY_PARTS.map((item, index) => (
              <Reveal
                key={item.key}
                kind="scale"
                duration={600}
                delay={index * 150}
                className="tb3-body-card"
              >
                <BodyCard type={item.key} />
                <strong className="serif-cn">{item.label}</strong>
                <span>{item.note}</span>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="tb3-scene tb3-entrances">
          <Reveal kind="fall" duration={520} className="tb3-kicker mono">
            NOT THREE PRODUCTS
          </Reveal>
          <Reveal kind="blur" duration={820} className="tb3-entrances-title serif-cn">
            几个入口，
            <br />
            不是几套东西。
          </Reveal>
          <div className="tb3-entrance-map" aria-hidden>
            <span className="tb3-entry tb3-entry-a">电脑</span>
            <span className="tb3-entry tb3-entry-b">现实身体</span>
            <span className="tb3-entry tb3-entry-c">外部计算</span>
            <span className="tb3-entry-core">shared memory</span>
            <svg viewBox="0 0 980 420">
              <path d="M186 122 C320 192,394 230,490 230 C610 230,680 178,800 120" />
              <path d="M490 230 C500 290,500 326,490 366" />
            </svg>
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="tb3-scene tb3-final">
          <Reveal kind="fall" duration={520} className="tb3-kicker mono">
            ONE SILICON COMPANION
          </Reveal>
          <Reveal kind="blur" duration={860} className="tb3-final-title serif-cn">
            同一个会积累经验的
            <br />
            硅基伙伴。
          </Reveal>
          <Reveal kind="scale" duration={760} delay={260} className="tb3-product-image">
            <img src={HERO} alt="智械宝贝产品形态" />
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
