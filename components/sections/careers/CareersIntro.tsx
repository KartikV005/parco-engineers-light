import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckBoldIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";

const CULTURE_CARDS = [
  {
    title: "Engineering & Growth",
    text: "Build practical expertise across structural fabrication, hot-dip galvanizing, and EPC project supply.",
  },
  {
    title: "Safety-First Operations",
    text: "Work within ISO 45001:2018 certified workplace health and safety protocols across every bay.",
  },
  {
    title: "Collaborative Teams",
    text: "Partner closely with experienced production, QA/QC, design, and client support specialists.",
  },
  {
    title: "Long-Term Stability",
    text: "Join a growing Mumbai-headquartered engineering firm trusted since 1999.",
  },
];

export function CareersIntro() {
  return (
    <section className="careers-intro-section" id="culture">
      <div className="careers-intro-backdrop dot-grid-bg" aria-hidden="true" />
      <div className="container careers-intro-grid">
        <Reveal variant="left" className="careers-left-media">
          <div className="careers-worker-photo chamfer-both-lg">
            <Img
              src="/assets/parco/team-parco.jpg"
              alt="PARCO Engineers manufacturing and operations team in Navi Mumbai"
              sizes={SIZES.half}
            />
          </div>
          <div className="careers-award-overlay">
            <div className="careers-award-inner chamfer-both-sm">
              <div className="careers-award-icon" style={{ color: "var(--color-accent)" }}>
                <ShieldCheckIcon width={36} height={36} aria-hidden="true" />
              </div>
              <h3 className="careers-award-title">
                ISO 45001:2018
                <br />
                Safety Culture
              </h3>
              <p className="careers-award-text">
                Certified occupational health, environmental, and quality systems
                guiding our Kalamboli and Navi Mumbai facilities.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="careers-right-content">
          <Eyebrow light>Life at PARCO</Eyebrow>
          <h2 className="section-heading section-heading-light">
            Build Your Career in Industrial Engineering
          </h2>
          <p className="body-copy body-copy-light">
            Be part of <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong>, supporting
            India&apos;s landmark airports, metro networks, solar parks, and ports.
          </p>

          <div className="culture-grid">
            {CULTURE_CARDS.map((card) => (
              <article className="culture-card chamfer-both-sm" key={card.title}>
                <div className="culture-check" aria-hidden="true">
                  <CheckBoldIcon />
                </div>
                <h3 className="culture-title">{card.title}</h3>
                <p className="culture-text">{card.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
