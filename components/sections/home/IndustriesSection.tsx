import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  ArrowRightIcon,
  FactoryIcon,
  LayersIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { PARCO_INDUSTRIES } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

const SECTOR_ICONS = [
  LayersIcon,
  ShieldCheckIcon,
  SettingsIcon,
  TruckIcon,
  FactoryIcon,
  LayersIcon,
  TruckIcon,
  ShieldCheckIcon,
];

/** 8-sector Industries We Serve section on soft steel-grey background with white cards. */
export function IndustriesSection() {
  return (
    <section className="industries-home-section" id="industries">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>Industries We Serve</Eyebrow>
          <h2 className="section-heading">
            Powering Core Indian Infrastructure &amp; Industry
          </h2>
          <p className="section-subtitle">
            <strong>PARCO Engineers</strong> supplies hot-dip galvanized structural
            steel, earthing systems, and fabricated assemblies across vital sectors.
          </p>
        </Reveal>

        <div className="services-grid">
          {PARCO_INDUSTRIES.map((industry, index) => {
            const Icon = SECTOR_ICONS[index % SECTOR_ICONS.length];
            return (
              <Reveal
                as="article"
                delay={(index % 4) * 80}
                className="service-card chamfer-both-lg"
                key={industry.title}
              >
                <div className="service-card-media">
                  <Img
                    className="service-card-bg"
                    src={industry.image}
                    alt={industry.imageAlt}
                    sizes={SIZES.quarter}
                  />
                </div>
                <div className="service-card-body">
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "36px",
                      height: "36px",
                      backgroundColor: "var(--color-accent-pale)",
                      color: "var(--color-accent)",
                      border: "1px solid rgba(232, 121, 56, 0.25)",
                      marginBottom: "4px",
                    }}
                    aria-hidden="true"
                  >
                    <Icon width={18} height={18} />
                  </div>
                  <h3 className="service-card-title">{industry.title}</h3>
                  <p className="service-card-desc">{industry.description}</p>
                  <Link href={ROUTES.industries} className="service-card-link">
                    Explore Sector
                    <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
