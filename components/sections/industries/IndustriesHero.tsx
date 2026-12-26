import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckBoldIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { PARCO_INDUSTRIES } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";

const STATS = [
  { target: 25, suffix: "+", label: "Years Industry Experience" },
  { target: 350, suffix: "+", label: "Product SKUs" },
  { target: 1500, suffix: " MT", format: "comma" as const, label: "Monthly Capacity" },
];

export function IndustriesHero() {
  return (
    <section className="industries-hero-section" id="industries">
      <div className="industries-backdrop dot-grid-bg" aria-hidden="true" />
      <div className="container industries-grid">
        <Reveal variant="left" className="industries-left">
          <Eyebrow light>Industries We Serve</Eyebrow>
          <h2 className="section-heading section-heading-light">
            Galvanized Steel Built for Demanding Sectors
          </h2>
          <p className="body-copy body-copy-light">
            <strong>PARCO Engineers</strong> delivers structural angles, channels,
            earthing systems, cable trays, gratings, and solar structures across
            eight core Indian industries.
          </p>

          <div className="industry-cards-grid">
            {PARCO_INDUSTRIES.map((card, index) => (
              <article className="industry-card chamfer-tl-md" key={card.title}>
                <div className="industry-icon" aria-hidden="true">
                  {index % 2 === 0 ? (
                    <ShieldCheckIcon width={22} height={22} />
                  ) : (
                    <CheckBoldIcon width={20} height={20} />
                  )}
                </div>
                <h3 className="industry-title">{card.title}</h3>
                <p className="industry-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={140} className="industries-right">
          <div className="industries-photo-tall chamfer-tl-lg">
            <Img
              src="/assets/parco/airport-infra.webp"
              alt="Galvanized structural steel walkway at modern airport infrastructure"
              sizes={SIZES.collageTile}
            />
          </div>

          <div className="industries-right-stack">
            <div className="industries-stats-box">
              {STATS.map((stat) => (
                <div className="who-stat-item" key={stat.label}>
                  <div className="who-stat-number">
                    <Counter target={stat.target} format={stat.format} />
                    {stat.suffix && (
                      <span className="stat-accent">{stat.suffix}</span>
                    )}
                  </div>
                  <div className="who-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="industries-photo-overlap chamfer-br-lg-frame">
              <div className="industries-photo-overlap-inner chamfer-br-md">
                <Img
                  src="/assets/parco/metro-infra.png"
                  alt="Metro rail and freight corridor infrastructure"
                  sizes={SIZES.collageTile}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
