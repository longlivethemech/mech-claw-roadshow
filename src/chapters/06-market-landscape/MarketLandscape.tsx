import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import { NumberTicker } from "../../shared/NumberTicker";
import type { ChapterStepProps } from "../../registry/types";
import "./MarketLandscape.css";

const A = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

const WALL = [
  "jibo.jpg",
  "anki_cozmo.png",
  "anki_vector.jpg",
  "kuri.jpg",
  "moxie.webp",
  "eilik.jpg",
  "moflin.jpg",
  "ropet.jpg",
  "fuzozo.jpg",
  "bubblepal.jpg",
  "lovipeer.jpg",
  "miko3.jpg",
  "miko_mini.jpg",
  "luka.png",
  "aibi.jpg",
  "sentigent.png",
  "lepro_ami.jpg",
  "lovot.jpg",
  "loona.webp",
  "emo.jpg",
  "elliq.png",
  "enabot_ebox.jpg",
  "tcl_aime.jpg",
  "duoqi.jpg",
  "amoo.jpg",
];

const TOMBS = [
  { img: "anki_cozmo.png", name: "Anki", tag: "高融资 · 仍倒下" },
  { img: "jibo.jpg", name: "Jibo", tag: "MIT 名门 · 云关停" },
  { img: "kuri.jpg", name: "Kuri", tag: "大厂背书 · 未量产" },
  { img: "moxie.webp", name: "Moxie", tag: "验证需求 · 成本过重" },
];

const CATEGORIES = [
  {
    title: "情感桌宠",
    note: "表情、触感强；开放学习和真实行动弱",
    products: [
      { img: "eilik.jpg", name: "Eilik" },
      { img: "emo.jpg", name: "EMO" },
      { img: "moflin.jpg", name: "Moflin" },
      { img: "ropet.jpg", name: "Ropet" },
    ],
  },
  {
    title: "家庭陪伴",
    note: "服务场景清楚；成本、云依赖和长期关系压力高",
    products: [
      { img: "loona.webp", name: "Loona" },
      { img: "lovot.jpg", name: "LOVOT" },
      { img: "elliq.png", name: "ElliQ" },
      { img: "enabot_ebox.jpg", name: "Enabot" },
    ],
  },
  {
    title: "桌面虚拟体",
    note: "对话和形象更强；身体仍停留在屏幕或桌面",
    products: [
      { img: "lepro_ami.jpg", name: "Lepro Ami" },
      { img: "aibi.jpg", name: "AIBI" },
      { img: "tcl_aime.jpg", name: "AiMe" },
      { img: "bubblepal.jpg", name: "BubblePal" },
    ],
  },
  {
    title: "移动 / 户外",
    note: "开始进入开放空间；但连续主体还没有成为核心",
    products: [
      { img: "sentigent.png", name: "ROVAR X3" },
      { img: "amoo.jpg", name: "Amoo" },
      { img: "lilmilo.png", name: "LilMilo" },
      { img: "loona_deskmate.jpeg", name: "DeskMate" },
    ],
  },
];

const LLM_SIGNALS = ["Loona", "EMO", "Miko", "EBO X", "Vector 2.0"];

const ISLANDS = [
  { name: "聊天 AI", body: "语言很强，但缺少身体反馈。" },
  { name: "桌面宠物", body: "情绪很强，但开放成长有限。" },
  { name: "社交机器人", body: "形态完整，但成本和云依赖脆弱。" },
  { name: "maker 套件", body: "能动手改造，但很难形成连续人格。" },
];

const MATRIX = [
  { name: "聊天 AI", cells: ["无", "强", "弱", "局部"] },
  { name: "桌面宠物", cells: ["局部", "弱", "局部", "弱"] },
  { name: "社交机器人", cells: ["强", "局部", "局部", "弱"] },
  { name: "maker 套件", cells: ["强", "弱", "弱", "弱"] },
  { name: "智械宝贝", cells: ["强", "强", "强", "连续"], ours: true },
];

export default function MarketLandscape({ step }: ChapterStepProps) {
  return (
    <div className="ml-root">
      <div className="ml-grid" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="ml-scene ml-map">
          <Reveal kind="fall" duration={520} className="ml-kicker mono">
            MARKET MAP · 25 UNITS
          </Reveal>
          <div className="ml-wall" aria-hidden>
            {WALL.map((src, i) => (
              <span key={src} className="ml-wall-cell" style={{ animationDelay: `${80 + i * 42}ms` }}>
                <img src={A(src)} alt="" />
              </span>
            ))}
          </div>
          <Reveal kind="rise" duration={760} delay={620} className="ml-map-copy">
            <strong className="serif-cn">市场不是空白。</strong>
            <span>
              我们扫过
              <NumberTicker to={25} from={0} decimals={0} duration={900} delay={720} className="ml-num" />
              款代表机型。
            </span>
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="ml-scene ml-grave">
          <Reveal kind="fall" duration={520} className="ml-kicker mono">
            THE GRAVEYARD
          </Reveal>
          <Reveal kind="blur" duration={760} className="ml-grave-title serif-cn">
            先看墓园。
          </Reveal>
          <div className="ml-tombs">
            {TOMBS.map((item, i) => (
              <Reveal key={item.name} kind="scale" duration={560} delay={150 + i * 120} className="ml-tomb">
                <img src={A(item.img)} alt={item.name} />
                <strong>{item.name}</strong>
                <span>{item.tag}</span>
              </Reveal>
            ))}
          </div>
          <Reveal kind="rise" duration={680} delay={680} className="ml-causes">
            <span>现金流</span>
            <span>长期使用理由</span>
            <span>云依赖</span>
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="ml-scene ml-cats">
          <Reveal kind="fall" duration={520} className="ml-kicker mono">
            CURRENT PRODUCTS
          </Reveal>
          <Reveal kind="blur" duration={740} className="ml-cats-title serif-cn">
            在售产品很热闹，
            <br />
            但各走各的窄路。
          </Reveal>
          <div className="ml-cat-grid">
            {CATEGORIES.map((cat, i) => (
              <Reveal key={cat.title} kind="scale" duration={540} delay={160 + i * 110} className="ml-cat-card">
                <div className="ml-cat-images">
                  {cat.products.map((p) => (
                    <img key={p.name} src={A(p.img)} alt={p.name} />
                  ))}
                </div>
                <strong>{cat.title}</strong>
                <span>{cat.note}</span>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="ml-scene ml-llm">
          <Reveal kind="fall" duration={520} className="ml-kicker mono">
            LLM IS BECOMING TABLE STAKES
          </Reveal>
          <Reveal kind="blur" duration={780} className="ml-llm-title serif-cn">
            LLM 正在变成标配，
            <br />
            但不是答案。
          </Reveal>
          <Reveal kind="rise" duration={620} delay={360} className="ml-llm-sub">
            会聊天，不等于会一起生活。
          </Reveal>
          <div className="ml-llm-chips">
            {LLM_SIGNALS.map((name, i) => (
              <Reveal key={name} kind="scale" duration={440} delay={640 + i * 90} className="ml-chip mono">
                {name}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="ml-scene ml-islands">
          <Reveal kind="fall" duration={520} className="ml-kicker mono">
            FRAGMENTED EXPERIENCE
          </Reveal>
          <Reveal kind="blur" duration={760} className="ml-islands-title serif-cn">
            最大缺口，
            <br />
            不是没有陪伴产品。
          </Reveal>
          <div className="ml-island-grid">
            {ISLANDS.map((item, i) => (
              <Reveal key={item.name} kind="wipe-r" duration={540} delay={180 + i * 130} className="ml-island">
                <strong>{item.name}</strong>
                <span>{item.body}</span>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="ml-scene ml-matrix">
          <Reveal kind="fall" duration={520} className="ml-kicker mono">
            WHERE THE GAP IS
          </Reveal>
          <div className="ml-table">
            <div className="ml-table-row ml-head">
              <span>类型</span>
              <span>身体</span>
              <span>长期记忆</span>
              <span>共同经历</span>
              <span>跨端连续</span>
            </div>
            {MATRIX.map((row, i) => (
              <Reveal
                key={row.name}
                kind="wipe-r"
                duration={520}
                delay={140 + i * 130}
                className={`ml-table-row${row.ours ? " is-ours" : ""}`}
              >
                <strong>{row.name}</strong>
                {row.cells.map((cell, j) => (
                  <span key={`${row.name}-${j}`}>{cell}</span>
                ))}
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 6}>
        <section className="ml-scene ml-claim">
          <Reveal kind="fall" duration={520} className="ml-kicker mono">
            OUR POSITION
          </Reveal>
          <Reveal kind="blur" duration={800} className="ml-claim-title serif-cn">
            空位在
            <br />
            连续主体。
          </Reveal>
          <Reveal kind="rise" duration={680} delay={420} className="ml-formula">
            <span>身体</span>
            <i />
            <span>记忆</span>
            <i />
            <span>关系</span>
            <i />
            <span>行动</span>
          </Reveal>
          <Reveal kind="rise" duration={620} delay={760} className="ml-claim-sub">
            智械宝贝要把这些能力收束到同一个可成长的主体里。
          </Reveal>
        </section>
      </SceneFade>
    </div>
  );
}
