import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import { ROUTES } from "@/lib/navigation";

export function HomeHero() {
  return (
    <section className="hero-section" id="hero">
      {/* Full-bleed auto-rotating facility & infrastructure banner slider */}
      <HeroSlideshow />
      <div className="hero-bg-scrim" aria-hidden="true" />
      <span className="hero-corner-stripe hero-corner-stripe--tl" aria-hidden="true" />
      <span className="hero-corner-stripe hero-corner-stripe--br" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-main">
          <Reveal className="hero-copy-block">
            <div className="hero-eyebrow-row">
              <span className="hero-eyebrow-bar" aria-hidden="true" />
              <span>PARCO ENGINEERS (MUMBAI) PVT. LTD.</span>
            </div>

            <h1 className="hero-title">
              ENGINEERED STEEL.
              <br />
              <span className="hero-title-accent">BUILT TO LAST.</span>
            </h1>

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
              <Link href={ROUTES.contact} className="btn btn-secondary-navy btn-body">
                CONTACT OUR TEAM
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
