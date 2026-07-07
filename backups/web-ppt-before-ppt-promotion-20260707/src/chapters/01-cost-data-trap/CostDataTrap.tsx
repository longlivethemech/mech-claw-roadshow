import { Reveal } from "../../shared/Reveal";
import { SceneFade } from "../../shared/SceneFade";
import type { ChapterStepProps } from "../../registry/types";
import "./CostDataTrap.css";

const PRESSURES = [
  { id: "robot", label: "机器人", value: "贵", detail: "硬件 / 维护 / 场地", width: 86 },
  { id: "data", label: "数据", value: "慢", detail: "采集 / 标注 / 回放", width: 62 },
  { id: "train", label: "训练", value: "长", detail: "仿真 / 微调 / 验证", width: 76 },
];

const RISKS = [
  { id: "fall", label: "机器会摔", note: "一次失误，就是硬件损耗" },
  { id: "change", label: "环境会变", note: "同一个动作，换个位置就失效" },
  { id: "hurt", label: "人会受伤", note: "真实空间不能无限试错" },
];

const LOOP = ["贵", "机器少", "真实数据少", "泛化差"];

function CostCurve() {
  return (
    <svg className="cdt-curve" viewBox="0 0 960 360" aria-hidden>
      <path className="cdt-curve-grid" d="M80 40V312 M300 40V312 M520 40V312 M740 40V312 M56 284H900 M56 210H900 M56 136H900 M56 62H900" />
      <path className="cdt-curve-base" d="M78 292 C220 278,330 260,430 224 C560 178,635 116,875 64" />
      <path className="cdt-curve-hot" d="M78 292 C220 278,330 260,430 224 C560 178,635 116,875 64" />
      <circle className="cdt-curve-dot cdt-curve-dot-a" cx="430" cy="224" r="9" />
      <circle className="cdt-curve-dot cdt-curve-dot-b" cx="875" cy="64" r="12" />
      <text className="cdt-curve-axis cdt-curve-axis-x" x="686" y="334">真实世界复杂度</text>
      <text className="cdt-curve-axis cdt-curve-axis-y" x="20" y="66">成本</text>
      <text className="cdt-curve-tag" x="842" y="42">高</text>
    </svg>
  );
}

function RiskVisual({ type }: { type: string }) {
  if (type === "fall") {
    return (
      <svg className="cdt-risk-svg cdt-risk-svg-fall" viewBox="0 0 240 130" aria-hidden>
        <path className="cdt-risk-motion" d="M58 22 C90 36,112 56,130 86" />
        <g className="cdt-risk-robot" transform="translate(108 38) rotate(18)">
          <rect x="-34" y="-20" width="68" height="40" rx="8" />
          <circle cx="-20" cy="24" r="7" />
          <circle cx="20" cy="24" r="7" />
          <path d="M-13 -4 H13" />
        </g>
        <path className="cdt-risk-floor" d="M42 106 H198" />
        <path className="cdt-risk-crack" d="M126 106 L142 94 L152 106 L166 96" />
      </svg>
    );
  }

  if (type === "change") {
    return (
      <svg className="cdt-risk-svg cdt-risk-svg-change" viewBox="0 0 240 130" aria-hidden>
        <rect className="cdt-risk-room cdt-risk-room-old" x="44" y="28" width="70" height="54" rx="6" />
        <rect className="cdt-risk-room cdt-risk-room-new" x="126" y="48" width="70" height="54" rx="6" />
        <path className="cdt-risk-arrow" d="M90 100 C112 82,132 78,154 62" />
        <path className="cdt-risk-arrow-head" d="M148 60 L160 58 L155 70" />
        <text className="cdt-risk-mini-label" x="48" y="24">昨天</text>
        <text className="cdt-risk-mini-label" x="142" y="116">今天</text>
      </svg>
    );
  }

  return (
    <svg className="cdt-risk-svg cdt-risk-svg-hurt" viewBox="0 0 240 130" aria-hidden>
      <path className="cdt-risk-boundary" d="M42 100 C70 42,146 22,198 74" />
      <circle className="cdt-risk-person-head" cx="84" cy="54" r="13" />
      <path className="cdt-risk-person" d="M84 68 V103 M84 78 L62 91 M84 80 L106 92" />
      <path className="cdt-risk-arm" d="M160 34 L184 58 L152 78" />
      <circle className="cdt-risk-joint" cx="160" cy="34" r="8" />
      <circle className="cdt-risk-joint" cx="184" cy="58" r="8" />
      <text className="cdt-risk-mini-label" x="146" y="108">安全边界</text>
    </svg>
  );
}

function CostGate() {
  return (
    <svg className="cdt-gate-svg" viewBox="0 0 1040 380" aria-hidden>
      <path className="cdt-route-full" d="M70 250 C250 120,420 110,575 205 C710 288,835 282,982 122" />
      <path className="cdt-route-active" d="M70 250 C250 120,420 110,575 205" />
      <path className="cdt-route-after" d="M650 223 C762 276,850 260,982 122" />
      <g className="cdt-gate-block">
        <rect x="520" y="62" width="118" height="258" rx="10" />
        <path d="M548 82 V300 M578 82 V300 M608 82 V300" />
        <text x="579" y="348">成本闸门</text>
      </g>
      <circle className="cdt-route-stop" cx="575" cy="205" r="13" />
      <g className="cdt-route-labels">
        <text x="64" y="306">实验室</text>
        <text x="860" y="92">真实世界</text>
      </g>
    </svg>
  );
}

function CleanroomFrame() {
  return (
    <div className="cdt-cleanroom-frame" aria-hidden>
      <div className="cdt-lab-chamber">
        <div className="cdt-lab-rail" />
        <div className="cdt-lab-bench">
          <span className="cdt-lab-target">标定件</span>
          <span className="cdt-lab-track" />
        </div>
        <div className="cdt-lab-arm">
          <span className="cdt-lab-arm-base" />
          <span className="cdt-lab-arm-seg cdt-lab-arm-seg-a" />
          <span className="cdt-lab-arm-joint cdt-lab-arm-joint-a" />
          <span className="cdt-lab-arm-seg cdt-lab-arm-seg-b" />
          <span className="cdt-lab-arm-joint cdt-lab-arm-joint-b" />
          <span className="cdt-lab-gripper" />
        </div>
      </div>
      <div className="cdt-lab-control">
        <strong>工程师调试</strong>
        <span>参数</span>
        <span>回放</span>
        <span>校准</span>
      </div>
      <div className="cdt-lab-tags">
        <span>固定场地</span>
        <span>受控光照</span>
        <span>专业设备</span>
      </div>
    </div>
  );
}

function SpaceSketch({ type }: { type: "lab" | "life" }) {
  if (type === "lab") {
    return (
      <div className="cdt-space-sketch cdt-space-sketch-lab" aria-hidden>
        <span className="cdt-space-bench" />
        <span className="cdt-space-rail" />
        <span className="cdt-space-target" />
        <span className="cdt-space-label">固定台面</span>
      </div>
    );
  }

  return (
    <div className="cdt-space-sketch cdt-space-sketch-life" aria-hidden>
      <span className="cdt-home-sofa" />
      <span className="cdt-home-table" />
      <span className="cdt-home-path" />
      <span className="cdt-space-label">会变化的家</span>
    </div>
  );
}

function CostLoop() {
  return (
    <div className="cdt-loop-stage">
      {LOOP.map((item, index) => (
        <Reveal
          key={item}
          kind="scale"
          duration={560}
          delay={index * 160}
          className={`cdt-loop-node cdt-loop-node-${index}`}
        >
          <span className="cdt-loop-index mono">0{index + 1}</span>
          <strong>{item}</strong>
        </Reveal>
      ))}
      <svg className="cdt-loop-svg" viewBox="0 0 920 520" aria-hidden>
        <path d="M460 72 C704 70,830 214,758 352 C688 486,444 496,260 414 C94 340,94 156,260 94 C326 70,390 68,460 72" />
      </svg>
      <Reveal kind="fade" duration={720} delay={760} className="cdt-loop-center serif-cn">
        成本结构
      </Reveal>
    </div>
  );
}

export default function CostDataTrap({ step }: ChapterStepProps) {
  return (
    <div className="cdt-root">
      <div className="cdt-grid" aria-hidden />
      <div className="cdt-scan" aria-hidden />

      <SceneFade active={step === 0}>
        <section className="cdt-scene cdt-opening">
          <Reveal kind="fall" duration={560} className="cdt-kicker mono">
            REAL WORLD COST CURVE
          </Reveal>
          <Reveal kind="blur" duration={880} className="cdt-opening-title serif-cn">
            越接近真实世界，
            <br />
            越贵。
          </Reveal>
          <Reveal kind="rise" duration={640} delay={360} className="cdt-opening-sub">
            越慢，越难规模化。
          </Reveal>
          <CostCurve />
        </section>
      </SceneFade>

      <SceneFade active={step === 1}>
        <section className="cdt-scene cdt-pressure">
          <Reveal kind="fall" duration={520} className="cdt-kicker mono">
            THREE STACKED COSTS
          </Reveal>
          <Reveal kind="blur" duration={760} className="cdt-pressure-title serif-cn">
            三件事叠在一起。
          </Reveal>
          <div className="cdt-pressure-board">
            {PRESSURES.map((item, index) => (
              <Reveal
                key={item.id}
                kind="wipe-r"
                duration={640}
                delay={index * 180}
                className="cdt-pressure-row"
              >
                <span className="cdt-pressure-label">{item.label}</span>
                <span className="cdt-pressure-meter">
                  <span className="cdt-pressure-fill" style={{ width: `${item.width}%` }} />
                </span>
                <strong className="cdt-pressure-value serif-cn">{item.value}</strong>
                <span className="cdt-pressure-detail mono">{item.detail}</span>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 2}>
        <section className="cdt-scene cdt-hazard">
          <Reveal kind="fall" duration={520} className="cdt-kicker mono">
            REAL SPACE TRIAL COST
          </Reveal>
          <Reveal kind="blur" duration={760} className="cdt-hazard-title serif-cn">
            真实空间里，
            <br />
            试错不再便宜。
          </Reveal>
          <div className="cdt-hazard-field">
            {RISKS.map((risk, index) => (
              <Reveal
                key={risk.id}
                kind={index === 1 ? "fall" : "scale"}
                duration={600}
                delay={index * 190}
                className={`cdt-risk cdt-risk-${index}`}
              >
                <RiskVisual type={risk.id} />
                <strong>{risk.label}</strong>
                <span>{risk.note}</span>
              </Reveal>
            ))}
          </div>
        </section>
      </SceneFade>

      <SceneFade active={step === 3}>
        <section className="cdt-scene cdt-gate">
          <div className="cdt-gate-copy">
            <Reveal kind="fall" duration={520} className="cdt-kicker mono">
              BOTTLENECK
            </Reveal>
            <Reveal kind="blur" duration={760} className="cdt-gate-title serif-cn">
              不是某家公司
              <br />
              跑得慢。
            </Reveal>
            <Reveal kind="rise" duration={620} delay={360} className="cdt-gate-sub">
              是这条路的成本结构，还没打穿。
            </Reveal>
          </div>
          <Reveal kind="scale" duration={720} delay={120} className="cdt-gate-diagram">
            <CostGate />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 4}>
        <section className="cdt-scene cdt-cleanroom">
          <div className="cdt-cleanroom-copy">
            <Reveal kind="fall" duration={520} className="cdt-kicker mono">
              CONTROLLED ENVIRONMENT
            </Reveal>
            <Reveal kind="blur" duration={820} className="cdt-cleanroom-title serif-cn">
              无尘房里
              <br />
              调精密仪器。
            </Reveal>
            <Reveal kind="rise" duration={560} delay={460} className="cdt-cleanroom-note">
              设备昂贵，环境受控，还要长期调试。
            </Reveal>
          </div>
          <Reveal kind="wipe-r" duration={760} delay={160} className="cdt-cleanroom-visual">
            <CleanroomFrame />
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 5}>
        <section className="cdt-scene cdt-split">
          <Reveal kind="fall" duration={520} className="cdt-kicker mono">
            LAB ABILITY / LIFE ABILITY
          </Reveal>
          <div className="cdt-split-panels">
            <Reveal kind="wipe-r" duration={700} className="cdt-split-panel">
              <span className="cdt-split-tag mono">CONTROLLED</span>
              <strong className="serif-cn">实验能力</strong>
              <SpaceSketch type="lab" />
              <span>固定环境 / 专业调试 / 高成本复现</span>
            </Reveal>
            <Reveal kind="tight" duration={720} delay={300} className="cdt-not-equal">
              ≠
            </Reveal>
            <Reveal kind="wipe-r" duration={700} delay={480} className="cdt-split-panel cdt-split-panel-life">
              <span className="cdt-split-tag mono">DAILY SPACE</span>
              <strong className="serif-cn">生活能力</strong>
              <SpaceSketch type="life" />
              <span>普通家庭 / 高频变化 / 低成本试错</span>
            </Reveal>
          </div>
          <Reveal kind="rise" duration={620} delay={880} className="cdt-split-line serif-cn">
            最后调出来的能力，仍然离普通人的家很远。
          </Reveal>
        </section>
      </SceneFade>

      <SceneFade active={step === 6}>
        <section className="cdt-scene cdt-loop">
          <Reveal kind="fall" duration={520} className="cdt-kicker mono">
            COST / DATA LOOP
          </Reveal>
          <Reveal kind="blur" duration={760} className="cdt-loop-title serif-cn">
            贵，所以少。
            <br />
            少，所以数据少。
          </Reveal>
          <CostLoop />
        </section>
      </SceneFade>

      <SceneFade active={step === 7}>
        <section className="cdt-scene cdt-final">
          <Reveal kind="fall" duration={520} className="cdt-kicker mono">
            CONCLUSION
          </Reveal>
          <Reveal kind="blur" duration={900} className="cdt-final-title serif-cn">
            数据稀缺
            <br />
            不是偶然。
          </Reveal>
          <Reveal kind="rise" duration={680} delay={420} className="cdt-final-sub">
            它是成本结构的结果。
          </Reveal>
          <div className="cdt-final-rail" aria-hidden>
            <span />
            <span />
            <span />
          </div>
        </section>
      </SceneFade>
    </div>
  );
}
