import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckBoldIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";

const STATS = [
  { target: 25, suffix: "+", label: "Years Industry Experience" },
  { target: 350, suffix: "+", label: "Product SKUs" },
  { target: 1500, suffix: " MT", format: "comma" as const, label: "Monthly Capacity" },
];

const FEATURES = [
  {
    title: "Ready Stock Availability",
    text: "Substantial MS and galvanized inventory at our Kalamboli Steel Market yard for fast turnaround.",
  },
  {
    title: "In-House Design & Fabrication",
    text: "Dedicated engineering team and 3 overhead cranes supporting heavy structural fabrication.",
  },
  {
    title: "Verified ISO & ASTM Quality",
    text: "Certified under ISO 9001:2015, 14001:2015, and 45001:2018 with ASTM A123 / ISO 1461 compliance.",
  },
  {
    title: "Proven Infrastructure Track Record",
    text: "Trusted material partner across airports, metro corridors, thermal power plants, and ports.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="why-section" id="why-choose-us">
      <div className="container why-grid">
        <Reveal variant="left" className="why-collage">
          <div className="why-left-stack">
            <div className="why-stats-card chamfer-tl-md">
              {STATS.map((stat) => (
                <div className="why-stat-item" key={stat.label}>
                  <div className="why-stat-num">
                    <Counter target={stat.target} format={stat.format} />
                    {stat.suffix && (
                      <span className="stat-accent">{stat.suffix}</span>
                    )}
                  </div>
                  <div className="why-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="why-photo-overlap chamfer-bl-frame">
              <div className="why-photo-overlap-inner chamfer-bl-md">
                <Img
                  src="/assets/parco/galvanization-process.jpg"
                  alt="Hot-dip galvanizing tanks at PARCO facility"
                  sizes={SIZES.collageTile}
                />
              </div>
            </div>
          </div>

          <div className="why-photo-tall chamfer-both-lg">
            <Img
              src="/assets/parco/about-facility.jpg"
              alt="PARCO Engineers manufacturing plant and stockyard in Kalamboli"
              sizes={SIZES.collageTile}
            />
          </div>
        </Reveal>

        <Reveal delay={120} className="why-content">
          <Eyebrow>Why Choose PARCO</Eyebrow>
          <h2 className="section-heading">
            Dependable Steel Engineering Built Since 1999
          </h2>
          <p className="body-copy">
            <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong> combines ready-stock
            scale, in-house fabrication, and heavy-duty hot-dip galvanizing to keep
            critical industrial schedules moving.
          </p>

          <div className="why-features-grid">
            {FEATURES.map((feature, index) => (
              <article className="why-feature-card chamfer-both-sm" key={feature.title}>
                <div className="why-feature-icon" aria-hidden="true">
                  {index % 2 === 0 ? (
                    <ShieldCheckIcon width={22} height={22} />
                  ) : (
                    <CheckBoldIcon width={20} height={20} />
                  )}
                </div>
                <h3 className="why-feature-title">{feature.title}</h3>
                <p className="why-feature-text">{feature.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
