import Link from "next/link";

import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

const STATS = [
  { target: 25, suffix: "+", label: "Years Industry Experience" },
  { target: 1999, suffix: "", label: "Established in Mumbai" },
];

/** Split steel-grey-to-warm-white intro with the stacked photo/stat collage. */
export function WhoWeAre() {
  return (
    <section className="who-section" id="who-we-are">
      <div className="who-top-backdrop" aria-hidden="true" />
      <div className="container who-container">
        <div className="who-left">
          <Reveal variant="left" className="who-left-top">
            <Eyebrow light>Company Introduction</Eyebrow>
            <h2 className="section-heading section-heading-light">
              YOUR TRUSTED PARTNER IN GALVANIZED STEEL SOLUTIONS
            </h2>
          </Reveal>

          <Reveal delay={140} className="who-left-bottom">
            <p className="body-copy">
              <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong> is an established
              engineering and manufacturing company specializing in galvanized steel
              products, fabrication and corrosion-protection solutions.
            </p>
            <p className="body-copy">
              With decades of industry experience, PARCO supports infrastructure,
              energy, industrial and construction sectors with dependable steel products
              and engineered solutions.
            </p>
            <Link href={ROUTES.about} className="btn btn-primary btn-body">
              Learn About Us
            </Link>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={150} className="who-right">
          {/* Tall Factory Photo */}
          <div className="who-photo-main chamfer-tl-lg">
            <Img
              src="/assets/parco/about-facility.jpg"
              alt="PARCO Engineers manufacturing unit and steel yard in Kalamboli, Navi Mumbai"
              sizes={SIZES.collageTile}
            />
          </div>

          <div className="who-right-stack">
            {/* Deep Navy Stat Box */}
            <div className="who-stats-box">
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

            {/* Bottom Overlapping Horizontal Photo with Warm Frame */}
            <div className="who-photo-overlap chamfer-br-lg-frame">
              <div className="who-photo-overlap-inner chamfer-br-md">
                <Img
                  src="/assets/parco/galvanization-process.jpg"
                  alt="Hot-dip galvanizing bath line at PARCO Engineers"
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
