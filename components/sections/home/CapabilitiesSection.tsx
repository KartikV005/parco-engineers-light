import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  CheckBoldIcon,
  FactoryIcon,
  LayersIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/ui/icons";
import { PARCO_CAPABILITIES } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

const CAPABILITY_ICONS = [
  ShieldCheckIcon,
  SettingsIcon,
  FactoryIcon,
  LayersIcon,
  CheckBoldIcon,
  TruckIcon,
];

/** Six core PARCO capabilities rendered on a Warm White band with engineering icons. */
export function CapabilitiesSection() {
  return (
    <section
      className="process-section"
      id="capabilities"
      style={{ backgroundColor: "var(--color-bg-steel)" }}
    >
      <div className="container">
        <Reveal className="projects-header-row">
          <div className="projects-header-left">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 className="section-heading">
              Integrated Galvanizing &amp; Fabrication Capabilities
            </h2>
          </div>
          <div className="projects-header-right">
            <p className="body-copy">
              From chemical surface preparation and hot-dip zinc baths to crane-assisted
              handling and pan-India dispatch, <strong>PARCO Engineers</strong> maintains
              end-to-end operational control.
            </p>
            <div style={{ marginTop: "20px" }}>
              <Link href={ROUTES.capabilities} className="btn btn-primary btn-body">
                View Capabilities
              </Link>
            </div>
          </div>
        </Reveal>

        <div
          className="why-features-grid"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "24px",
            marginTop: 0,
          }}
        >
          {PARCO_CAPABILITIES.map((cap, index) => {
            const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];
            return (
              <Reveal
                as="article"
                key={cap.title}
                delay={(index % 3) * 80}
                className="why-feature-card chamfer-both-sm"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingBottom: "12px",
                    borderBottom: "1px solid var(--color-border)",
                  }}
                >
                  <div
                    className="why-feature-icon"
                    style={{ marginBottom: 0 }}
                    aria-hidden="true"
                  >
                    <Icon width={22} height={22} />
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "34px",
                      fontWeight: 700,
                      lineHeight: 1,
                      color: "var(--color-accent)",
                    }}
                  >
                    {cap.num}
                  </span>
                </div>
                <h3 className="why-feature-title">{cap.title}</h3>
                <p className="why-feature-text">{cap.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
