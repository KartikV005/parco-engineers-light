import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon, CheckBoldIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { APPLICATION_SOLUTIONS } from "@/lib/applications-data";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";
import type { ApplicationSolution } from "@/types";

interface ApplicationDetailViewProps {
  solution: ApplicationSolution;
}

export function ApplicationDetailView({ solution }: ApplicationDetailViewProps) {
  const otherSolutions = APPLICATION_SOLUTIONS.filter((s) => s.slug !== solution.slug);

  return (
    <>
      {/* 1. Industry Introduction */}
      <section className="inner-section">
        <div className="container category-overview-grid">
          <Reveal variant="left">
            <Eyebrow>{solution.eyebrow}</Eyebrow>
            <h2 className="section-heading">{solution.name}</h2>
            {solution.overview.map((paragraph) => (
              <p className="body-copy" style={{ marginTop: "14px" }} key={paragraph}>
                {paragraph}
              </p>
            ))}

            <div style={{ marginTop: "24px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link href={ROUTES.contact} className="btn btn-primary btn-body">
                <span>Discuss Your Project</span>
                <ArrowRightIcon width={15} height={15} aria-hidden="true" />
              </Link>
              <Link href={ROUTES.applicationRange} className="btn btn-secondary-navy btn-body">
                <span>All Applications</span>
              </Link>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={100} className="category-banner-frame chamfer-both-lg">
            <Img
              src={solution.heroImage}
              alt={solution.heroAlt}
              sizes={SIZES.half}
            />
          </Reveal>
        </div>
      </section>

      {/* 2. Industry Challenges */}
      <section className="inner-section inner-section--alt">
        <div className="container">
          <Reveal className="section-header-center">
            <Eyebrow centered>Site Demands</Eyebrow>
            <h2 className="section-heading">Industry Engineering Challenges</h2>
            <p className="section-subtitle">{solution.intro}</p>
          </Reveal>

          <div className="app-challenge-grid">
            {solution.challenges.map((ch, idx) => (
              <Reveal key={ch.title} delay={(idx % 2) * 80} className="app-challenge-card">
                <h3>{ch.title}</h3>
                <p className="body-copy" style={{ fontSize: "14.5px" }}>
                  {ch.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Relevant PARCO Products */}
      <section className="inner-section">
        <div className="container">
          <Reveal className="section-header-center">
            <Eyebrow centered>Specified Systems</Eyebrow>
            <h2 className="section-heading">Recommended PARCO Products</h2>
          </Reveal>

          <div className="services-grid">
            {solution.relevantProducts.map((prod, idx) => (
              <Reveal
                as="article"
                key={prod.title}
                delay={idx * 70}
                className="service-card chamfer-both-lg"
              >
                <div className="service-card-media service-card-media--studio">
                  <Img
                    className="service-card-bg service-card-bg--contain"
                    src={prod.image}
                    alt={prod.title}
                    sizes={SIZES.quarter}
                  />
                </div>
                <div className="service-card-body">
                  <h3 className="service-card-title">{prod.title}</h3>
                  <p className="service-card-desc">{prod.description}</p>
                  <Link href={prod.href} className="service-card-link">
                    Explore Product
                    <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits & Applications List */}
      <section className="inner-section inner-section--alt">
        <div className="container detail-two-col">
          <Reveal className="detail-box chamfer-tl-sm">
            <h3>Key Sector Benefits</h3>
            <div className="highlights-check-grid" style={{ gridTemplateColumns: "1fr" }}>
              {solution.benefits.map((b) => (
                <div className="highlights-check-item" key={b.title}>
                  <span className="highlights-check-badge" aria-hidden="true">
                    <CheckBoldIcon width={13} height={13} />
                  </span>
                  <span>
                    <strong style={{ color: "var(--color-navy-dark)" }}>{b.title}:</strong>{" "}
                    {b.detail}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={90} className="detail-box chamfer-tl-sm">
            <h3>Installation Zones &amp; Related Solutions</h3>
            <div className="highlights-check-grid" style={{ gridTemplateColumns: "1fr" }}>
              {solution.applicationsList.map((zone) => (
                <div className="highlights-check-item" key={zone}>
                  <span className="highlights-check-badge" aria-hidden="true">
                    <CheckBoldIcon width={13} height={13} />
                  </span>
                  <span>{zone}</span>
                </div>
              ))}
            </div>

            {otherSolutions.length > 0 && (
              <div className="category-dir-links" style={{ marginTop: "24px" }}>
                {otherSolutions.map((rel) => (
                  <Link key={rel.slug} href={rel.href}>
                    <span>Related Solution: {rel.name}</span>
                    <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </Reveal>
        </div>

        {solution.comparisonRows && solution.comparisonRows.length > 0 && (
          <div className="container" style={{ marginTop: "36px" }}>
            <Reveal className="product-specs-card">
              <table className="product-specs-table">
                <thead>
                  <tr>
                    <th scope="col">Comparison Feature</th>
                    <th scope="col">Hot-Dip Galvanized Steel</th>
                    <th scope="col">Ordinary Painted Steel</th>
                  </tr>
                </thead>
                <tbody>
                  {solution.comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row">{row.feature}</th>
                      <td>
                        <strong style={{ color: "var(--color-navy-dark)" }}>
                          {row.galvanized}
                        </strong>
                      </td>
                      <td>{row.ordinary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        )}
      </section>

      {/* 5. FAQs */}
      {solution.faqs.length > 0 && (
        <section className="faq-section">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Application FAQs</Eyebrow>
              <h2 className="section-heading">Frequently Asked Questions</h2>
            </Reveal>
            <FaqAccordion items={solution.faqs} />
          </div>
        </section>
      )}

      {/* 6. CTA */}
      <section className="inner-cta-band navy-grid-bg">
        <div className="container inner-cta-row">
          <div className="inner-cta-copy">
            <Eyebrow light>Engineered Project Support</Eyebrow>
            <h2 className="section-heading section-heading-on-dark">
              Specify Galvanized Steel for {solution.name}
            </h2>
            <p className="body-copy">
              Connect with PARCO Engineers for ready stock pricing, technical drawings,
              and ASTM A123 / ISO 1461 galvanizing compliance.
            </p>
          </div>
          <Link href={ROUTES.contact} className="btn btn-primary btn-body">
            <span>Enquire Now</span>
            <ArrowRightIcon width={15} height={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
