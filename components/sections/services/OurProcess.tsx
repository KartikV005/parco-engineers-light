import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

const STEPS = [
  {
    num: "01",
    titleLines: ["Engineering &", "BOQ Review"],
    desc: "In-house design review of structural drawings, loads, and galvanizing specifications.",
  },
  {
    num: "02",
    titleLines: ["Precision", "Fabrication"],
    desc: "Cutting, punching, bending, and welding of MS angles, channels, trays, and frames.",
  },
  {
    num: "03",
    titleLines: ["Hot-Dip", "Galvanizing"],
    desc: "Multi-stage chemical cleaning, fluxing, and 450°C–460°C molten zinc immersion.",
  },
  {
    num: "04",
    titleLines: ["QA & Timely", "Dispatch"],
    desc: "Micron thickness inspection per ASTM A123 / ISO 1461 and prompt site delivery.",
  },
];

export function OurProcess() {
  return (
    <section className="process-section" id="process">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>Our Process</Eyebrow>
          <h2 className="section-heading">
            Controlled Workflow From Steel to Galvanized Finish
          </h2>
          <p className="section-subtitle">
            <strong>PARCO Engineers</strong> maintains strict stage-by-stage checks
            across fabrication, hot-dip galvanizing, and dispatch.
          </p>
        </Reveal>

        <div className="process-staircase">
          {STEPS.map((step, index) => (
            <Reveal
              as="article"
              key={step.num}
              delay={index * 80}
              className={`process-card process-step-${index + 1} chamfer-both-lg`}
            >
              <div className="process-num">{step.num}</div>
              <div className="process-body">
                <h3 className="process-title">
                  {step.titleLines[0]}
                  <br />
                  {step.titleLines[1]}
                </h3>
                <p className="process-desc">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
