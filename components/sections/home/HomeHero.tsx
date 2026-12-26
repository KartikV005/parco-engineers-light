import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import { CheckBoldIcon, ShieldCheckIcon } from "@/components/ui/icons";
import { ROUTES } from "@/lib/navigation";

const FEATURES = [
  {
    Icon: ShieldCheckIcon,
    titleLines: ["Hot-Dip", "Galvanizing"],
    text: "Heavy-duty zinc protection engineered for 25+ years of corrosion resistance.",
    chamfer: "chamfer-tl-sm",
  },
  {
    Icon: CheckBoldIcon,
    titleLines: ["ISO & Global", "Standards"],
    text: "Aligned with ISO 9001, 14001, 45001, ASTM A123, and BS EN ISO 1461.",
    chamfer: "chamfer-br-sm",
  },
];

export function HomeHero() {
  return (
    <section className="hero-section dot-grid-bg" id="hero">
      <div className="container hero-container">
        <Reveal>
          <div className="hero-eyebrow-row">
            <span className="hero-eyebrow-bar" aria-hidden="true" />
            <span>PARCO ENGINEERS (MUMBAI) PVT. LTD.</span>
          </div>
          <h1 className="hero-title">
            ENGINEERED STEEL.
            <br />
            <span className="hero-title-accent">BUILT TO LAST.</span>
          </h1>
        </Reveal>

        <div className="hero-grid">
          {/* Left Slideshow Column */}
          <Reveal variant="scale" delay={100} className="hero-media-frame">
            <HeroSlideshow />
            <div className="hero-media-scrim" />
            <div className="hero-media-badge">Since 1999 &bull; ISO Certified</div>
            <p className="hero-media-caption">
              Pioneers in Galvanized Iron &amp; Steel,
              <br />
              Mumbai &amp; Navi Mumbai Operations.
            </p>
          </Reveal>

          {/* Right Content Column */}
          <Reveal delay={180} className="hero-content">
            <p className="hero-description">
              Delivering reliable galvanized steel solutions for India&apos;s
              infrastructure, industrial and energy sectors. From precision angles,
              channels, and cable trays to SolSun solar mounting structures, PARCO
              Engineers delivers strength built for decades.
            </p>

            <div className="hero-cta-row">
              <a href="#products" className="btn btn-primary btn-body">
                EXPLORE PRODUCTS
              </a>
              <Link
                href={ROUTES.contact}
                className="btn btn-secondary-navy btn-body"
              >
                CONTACT OUR TEAM
              </Link>
            </div>

            <div className="hero-features">
              {FEATURES.map(({ Icon, titleLines, text, chamfer }) => (
                <article
                  className={`hero-feature-card ${chamfer}`}
                  key={titleLines.join("-")}
                >
                  <div className="hero-feature-icon" aria-hidden="true">
                    <Icon width={24} height={24} />
                  </div>
                  <h2 className="hero-feature-title">
                    {titleLines[0]}
                    <br />
                    {titleLines[1]}
                  </h2>
                  <p className="hero-feature-text">{text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
