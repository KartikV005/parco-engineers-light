import Link from "next/link";

import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { QUALITY_CERTIFICATES, TECHNICAL_STANDARDS } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

const STATS = [
  { target: 25, suffix: "+ YEARS", label: "Industry Experience" },
  { target: 350, suffix: "+", label: "Product SKUs" },
  { target: 1500, suffix: " MT", format: "comma" as const, label: "Monthly Manufacturing Capacity" },
  { target: 1999, suffix: "", label: "Established" },
];

/** Company statistics, quality commitment & verified ISO certification documents. */
export function Achievements() {
  return (
    <section className="achievements-section" id="certifications">
      <div className="container">
        <div className="achievements-grid">
          {/* Left Asymmetric Collage */}
          <Reveal variant="left" className="achievements-collage">
            <div className="achieve-photo-main chamfer-tl-lg">
              <Img
                src="/assets/parco/about-facility.jpg"
                alt="PARCO Engineers Kalamboli steel yard and manufacturing facility"
                sizes={SIZES.collageTile}
              />
            </div>

            <div className="achieve-right-stack">
              <div className="achieve-award-card">
                <h3 className="achieve-award-title">
                  ISO Certified
                  <br />
                  Quality Assurance
                </h3>
                <p className="achieve-award-text">
                  Aligned with ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018
                  systems alongside ASTM A123 and BS EN ISO 1461 hot-dip galvanizing
                  standards.
                </p>
              </div>

              <div className="achieve-photo-overlap chamfer-br-lg-frame">
                <div className="achieve-photo-overlap-inner chamfer-br-md">
                  <Img
                    src="/assets/parco/galvanization-process.jpg"
                    alt="Hot-dip galvanizing process tanks at PARCO facility"
                    sizes={SIZES.collageTile}
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Stats Column */}
          <Reveal delay={120} className="achievements-content">
            <Eyebrow>Quality &amp; Scale</Eyebrow>
            <h2 className="section-heading">
              Proven Capacity &amp; Certified Engineering
            </h2>
            <p className="body-copy">
              <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong> pairs decades of
              domain experience since 1999 with certified quality, environmental, and
              workplace safety systems across our Kalamboli and Navi Mumbai facilities.
            </p>
            <div>
              <Link href={ROUTES.contact} className="btn btn-primary btn-body">
                Request Quality Dossier
              </Link>
            </div>

            <div className="stats-grid-card chamfer-tr-md">
              {STATS.map((stat) => (
                <div className="stat-block" key={stat.label}>
                  <div className="stat-number">
                    <Counter target={stat.target} format={stat.format} />
                    {stat.suffix && <span className="stat-suffix">{stat.suffix}</span>}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Verified ISO Certification Documents & Applicable Technical Standards */}
        <Reveal delay={160} className="cert-strip">
          <div className="cert-header-row">
            <div>
              <Eyebrow>Quality &amp; Certifications</Eyebrow>
              <h3
                className="section-heading"
                style={{ fontSize: "clamp(32px, 3vw, 44px)" }}
              >
                Verified Management Certifications &amp; Standards
              </h3>
            </div>
            <div className="cert-standards-list" aria-label="Applicable Standards">
              {TECHNICAL_STANDARDS.map((std) => (
                <span className="cert-standard-pill" key={std}>
                  {std}
                </span>
              ))}
            </div>
          </div>

          <div className="cert-docs-grid">
            {QUALITY_CERTIFICATES.map((cert) => (
              <article className="cert-doc-card chamfer-both-sm" key={cert.standard}>
                <div className="cert-doc-frame">
                  <Img
                    className="cert-doc-img"
                    src={cert.image}
                    alt={cert.imageAlt}
                    sizes={SIZES.third}
                  />
                </div>
                <h4 className="cert-doc-title">{cert.standard}</h4>
                <p className="cert-doc-meta">
                  <strong>{cert.title}</strong>
                  <br />
                  {cert.accreditation}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
