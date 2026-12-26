import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";

const MISSION_POINTS = [
  "Providing on-time delivery of superior hot-dip galvanized iron and steel products.",
  "Prioritizing quality and customer satisfaction across every order and specification.",
  "Enhancing infrastructure lifespan and driving India's development with corrosion-free steel.",
  "Maintaining certified ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018 operations.",
];

const STATS = [
  { target: 25, suffix: "+", label: "Years Industry Experience" },
  { target: 1999, suffix: "", label: "Established in Mumbai" },
];

export function AboutWhoWeAre() {
  return (
    <section className="about-who-section" id="who-we-are">
      <div className="about-who-backdrop dot-grid-bg" aria-hidden="true" />
      <div className="container about-who-grid">
        <div className="about-who-left">
          <Reveal variant="left" className="about-who-top">
            <Eyebrow light>Who We Are</Eyebrow>
            <h2 className="section-heading section-heading-light">
              YOUR TRUSTED PARTNER IN GALVANIZED STEEL SOLUTIONS
            </h2>
          </Reveal>

          <Reveal delay={120} className="about-who-bottom">
            <p className="about-lead">
              Established in 1999,{" "}
              <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong> specializes in
              the manufacturing, fabrication, and supply of hot-dip galvanized
              iron and steel products for India&apos;s infrastructure, energy, and
              industrial sectors.
            </p>

            <div className="mission-block">
              <h3 className="mission-label">Our Mission</h3>
              <ul className="mission-list">
                {MISSION_POINTS.map((point) => (
                  <li key={point}>
                    <span className="mission-check" aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140} className="about-collage">
          <div className="about-collage-col">
            <div className="about-photo-top chamfer-tl-md">
              <Img
                src="/assets/parco/about-facility.jpg"
                alt="PARCO Engineers manufacturing plant in Kalamboli, Navi Mumbai"
                sizes={SIZES.collageTile}
              />
            </div>

            <div className="vision-card">
              <span className="vision-label">Our Vision</span>
              <p className="vision-text">
                Revolutionizing steel structures to make India corrosion-free with
                advanced hot-dip galvanized iron and steel solutions.
              </p>
            </div>
          </div>

          <div className="about-collage-col about-collage-col-right">
            <div className="about-stats-box">
              {STATS.map((stat) => (
                <div className="who-stat-item" key={stat.label}>
                  <div className="who-stat-number">
                    <Counter target={stat.target} />
                    {stat.suffix && (
                      <span className="stat-accent">{stat.suffix}</span>
                    )}
                  </div>
                  <div className="who-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="about-photo-bottom chamfer-br-md">
              <Img
                src="/assets/parco/galvanization-process.jpg"
                alt="Hot-dip galvanizing bath line at PARCO Engineers"
                sizes={SIZES.collageTile}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
