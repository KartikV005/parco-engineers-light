import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ProductGallery } from "@/components/sections/inner/ProductGallery";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon, CheckBoldIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";
import { getRelatedProducts } from "@/lib/products-data";
import type { ProductItem } from "@/types";

interface ProductDetailViewProps {
  product: ProductItem;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const related = getRelatedProducts(product.relatedSlugs);

  const backHref =
    product.categorySlug === "special-systems"
      ? ROUTES.products
      : product.categorySlug === "sheets"
        ? ROUTES.sheets
        : `${ROUTES.galvanizedProducts}/${product.categorySlug}`;

  const backLabel =
    product.categorySlug === "special-systems"
      ? "All Products"
      : product.categorySlug === "sheets"
        ? "Additional Sheet Catalogue"
        : `Back to ${product.categoryName}`;

  const relatedGridClass =
    related.length === 1
      ? "services-grid services-grid--1"
      : related.length === 2
        ? "services-grid services-grid--2"
        : related.length === 3
          ? "services-grid services-grid--3"
          : "services-grid";

  return (
    <>
      {/* 1. Product Hero: Gallery + Introduction */}
      <section className="inner-section">
        <div className="container product-detail-hero-grid">
          <Reveal variant="scale">
            <ProductGallery images={product.gallery} />
          </Reveal>

          <Reveal delay={90} className="product-detail-summary">
            <span className="product-detail-tag">{product.badge}</span>
            <h2 className="section-heading">{product.name}</h2>
            <p
              className="body-copy"
              style={{
                fontSize: "17px",
                color: "var(--color-navy-dark)",
                fontWeight: 500,
              }}
            >
              {product.intro}
            </p>
            <p className="body-copy">{product.description}</p>

            {/* Material Information */}
            <div
              style={{
                padding: "14px 18px",
                backgroundColor: "var(--color-offwhite)",
                border: "1px solid var(--color-border)",
                borderLeft: "4px solid var(--color-navy-dark)",
              }}
            >
              <strong
                style={{
                  color: "var(--color-navy-dark)",
                  display: "block",
                  marginBottom: "4px",
                  fontSize: "14px",
                }}
              >
                Material Information
              </strong>
              <span style={{ fontSize: "14px", color: "var(--color-body-gray)" }}>
                {product.materialInfo}
              </span>
            </div>

            {/* Galvanizing Information */}
            <div
              style={{
                padding: "14px 18px",
                backgroundColor: "var(--color-offwhite)",
                border: "1px solid var(--color-border)",
                borderLeft: "4px solid var(--color-accent)",
              }}
            >
              <strong
                style={{
                  color: "var(--color-navy-dark)",
                  display: "block",
                  marginBottom: "4px",
                  fontSize: "14px",
                }}
              >
                Hot-Dip Galvanizing &amp; Coating Standards
              </strong>
              <span style={{ fontSize: "14px", color: "var(--color-body-gray)" }}>
                {product.galvanizingInfo}
              </span>
            </div>

            {product.verificationNote && (
              <div
                style={{
                  padding: "12px 16px",
                  backgroundColor: "var(--color-bg-alt)",
                  border: "1px dashed var(--color-border-strong)",
                  fontSize: "13px",
                  color: "var(--color-body-gray)",
                }}
              >
                <strong style={{ color: "var(--color-navy-dark)" }}>
                  Specification Verification Note:{" "}
                </strong>
                {product.verificationNote}
              </div>
            )}

            <div
              style={{
                display: "flex",
                gap: "14px",
                flexWrap: "wrap",
                marginTop: "6px",
              }}
            >
              <Link href={ROUTES.contact} className="btn btn-primary btn-body">
                <span>Request a Quote</span>
                <ArrowRightIcon width={15} height={15} aria-hidden="true" />
              </Link>
              <Link href={backHref} className="btn btn-secondary-navy btn-body">
                <span>{backLabel}</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Technical Specifications & Available Dimensions */}
      {product.specs.length > 0 && (
        <section className="inner-section inner-section--alt">
          <div className="container">
            <Reveal className="section-header-center" style={{ marginBottom: "36px" }}>
              <Eyebrow centered>Technical Data</Eyebrow>
              <h2 className="section-heading">Specifications &amp; Sizes</h2>
            </Reveal>

            <Reveal className="product-specs-card">
              <table className="product-specs-table">
                <thead>
                  <tr>
                    <th scope="col">Specification Parameter</th>
                    <th scope="col">PARCO Standard / Supply Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>

            {product.standardSizes && product.standardSizes.length > 0 && (
              <Reveal delay={80} className="detail-box" style={{ marginTop: "24px" }}>
                <h3>Standard Supplied Sizes</h3>
                <div className="size-chips-wrap">
                  {product.standardSizes.map((size) => (
                    <span className="size-chip" key={size}>
                      {size}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 3. Applications & Benefits */}
      <section className="inner-section">
        <div className="container detail-two-col">
          <Reveal className="detail-box chamfer-tl-sm">
            <h3>Applications</h3>
            <div className="highlights-check-grid" style={{ gridTemplateColumns: "1fr" }}>
              {product.applications.map((item) => (
                <div className="highlights-check-item" key={item}>
                  <span className="highlights-check-badge" aria-hidden="true">
                    <CheckBoldIcon width={13} height={13} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={90} className="detail-box chamfer-tl-sm">
            <h3>Key Benefits &amp; Features</h3>
            <div className="highlights-check-grid" style={{ gridTemplateColumns: "1fr" }}>
              {product.benefits.map((item) => (
                <div className="highlights-check-item" key={item}>
                  <span className="highlights-check-badge" aria-hidden="true">
                    <CheckBoldIcon width={13} height={13} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Product FAQs */}
      {product.faqs.length > 0 && (
        <section className="faq-section" style={{ backgroundColor: "var(--color-bg-alt)" }}>
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Technical FAQs</Eyebrow>
              <h2 className="section-heading">Frequently Asked Questions</h2>
            </Reveal>
            <FaqAccordion items={product.faqs} />
          </div>
        </section>
      )}

      {/* 5. Related Products */}
      {related.length > 0 && (
        <section className="inner-section">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Related Offerings</Eyebrow>
              <h2 className="section-heading">Related PARCO Products</h2>
            </Reveal>

            <div className={relatedGridClass}>
              {related.map((rel, index) => (
                <Reveal
                  as="article"
                  key={rel.slug}
                  delay={index * 70}
                  className="service-card chamfer-both-lg"
                >
                  <div className="service-card-media service-card-media--studio">
                    <span className="service-card-tag">{rel.badge}</span>
                    <Img
                      className="service-card-bg service-card-bg--contain"
                      src={rel.image}
                      alt={rel.imageAlt}
                      sizes={SIZES.quarter}
                    />
                  </div>
                  <div className="service-card-body">
                    <h3 className="service-card-title">{rel.shortTitle}</h3>
                    <p className="service-card-desc">{rel.intro}</p>
                    <Link href={rel.href} className="service-card-link">
                      View Details
                      <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Request a Quote CTA */}
      <section className="inner-cta-band navy-grid-bg">
        <div className="container inner-cta-row">
          <div className="inner-cta-copy">
            <Eyebrow light>PARCO Direct Supply</Eyebrow>
            <h2 className="section-heading section-heading-on-dark">
              Request Quote for {product.shortTitle}
            </h2>
            <p className="body-copy">
              Get mill-certified steel dimensions, ASTM A123 / ISO 1461 galvanizing
              reports, and competitive dispatch timelines.
            </p>
          </div>
          <Link href={ROUTES.contact} className="btn btn-primary btn-body">
            <span>Request a Quote</span>
            <ArrowRightIcon width={15} height={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
