import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon, CheckBoldIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";
import {
  PRODUCT_CATEGORIES,
  getProductsByCategorySlug,
  getRelatedProducts,
} from "@/lib/products-data";
import type { ProductCategory } from "@/types";

interface CategoryViewProps {
  category: ProductCategory;
}

export function CategoryView({ category }: CategoryViewProps) {
  const products = getProductsByCategorySlug(category.slug);
  const otherCategories = PRODUCT_CATEGORIES.filter((c) => c.slug !== category.slug);

  // Collect related products outside this category so every category page cross-links cleanly
  const categorySlugSet = new Set(products.map((p) => p.slug));
  const relatedSlugs = Array.from(
    new Set(products.flatMap((p) => p.relatedSlugs)),
  ).filter((slug) => !categorySlugSet.has(slug));
  const relatedProducts = getRelatedProducts(relatedSlugs).slice(0, 3);

  const gridVariantClass =
    products.length === 1
      ? "services-grid services-grid--1"
      : products.length === 2
        ? "services-grid services-grid--2"
        : products.length === 3
          ? "services-grid services-grid--3"
          : "services-grid";

  return (
    <>
      {/* 1. Category Overview Banner Split */}
      <section className="inner-section">
        <div className="container category-overview-grid">
          <Reveal variant="left">
            <Eyebrow>{category.badge}</Eyebrow>
            <h2 className="section-heading">{category.name}</h2>
            <p className="body-copy" style={{ marginTop: "16px" }}>
              {category.description}
            </p>
            <p className="body-copy" style={{ marginTop: "12px" }}>
              {category.overview}
            </p>

            <div className="highlights-check-grid">
              {category.highlights.map((item) => (
                <div className="highlights-check-item" key={item}>
                  <span className="highlights-check-badge" aria-hidden="true">
                    <CheckBoldIcon width={13} height={13} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "28px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link href={ROUTES.contact} className="btn btn-primary btn-body">
                <span>Request Quote</span>
                <ArrowRightIcon width={15} height={15} aria-hidden="true" />
              </Link>
              <Link href={ROUTES.galvanizedProducts} className="btn btn-secondary-navy btn-body">
                <span>All Galvanized Product Categories</span>
              </Link>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={100} className="category-banner-frame chamfer-both-lg">
            <Img
              src={category.bannerImage}
              alt={category.bannerAlt}
              sizes={SIZES.half}
            />
          </Reveal>
        </div>
      </section>

      {/* 2. Products Grid in This Category */}
      <section className="inner-section inner-section--alt">
        <div className="container">
          <Reveal className="section-header-center">
            <Eyebrow centered>{`${category.name} Range`}</Eyebrow>
            <h2 className="section-heading">Available {category.name} Products</h2>
            <p className="section-subtitle">{category.intro}</p>
          </Reveal>

          <div className={gridVariantClass}>
            {products.map((product, index) => (
              <Reveal
                as="article"
                key={product.slug}
                delay={(index % 4) * 80}
                className="service-card chamfer-both-lg"
              >
                <div className="service-card-media service-card-media--studio">
                  <span className="service-card-tag">{product.badge}</span>
                  <Img
                    className="service-card-bg service-card-bg--contain"
                    src={product.image}
                    alt={product.imageAlt}
                    sizes={SIZES.quarter}
                  />
                </div>
                <div className="service-card-body">
                  <h3 className="service-card-title">{product.name}</h3>
                  <p className="service-card-desc">{product.intro}</p>
                  <Link href={product.href} className="service-card-link">
                    View Specifications
                    <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Applications & Other Galvanized Categories */}
      <section className="inner-section">
        <div className="container detail-two-col">
          <Reveal className="detail-box chamfer-tl-sm">
            <h3>Key Sector Applications</h3>
            <div className="highlights-check-grid" style={{ gridTemplateColumns: "1fr" }}>
              {category.applications.map((app) => (
                <div className="highlights-check-item" key={app}>
                  <span className="highlights-check-badge" aria-hidden="true">
                    <CheckBoldIcon width={13} height={13} />
                  </span>
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="detail-box chamfer-tl-sm">
            <h3>Other Galvanized Categories</h3>
            <div className="category-dir-links" style={{ borderTop: "none", paddingTop: 0 }}>
              {otherCategories.map((cat) => (
                <Link key={cat.slug} href={cat.href}>
                  <span>{cat.name}</span>
                  <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Related Products Across PARCO Catalogue */}
      {relatedProducts.length > 0 && (
        <section className="inner-section inner-section--alt">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Complementary Supply</Eyebrow>
              <h2 className="section-heading">Related Galvanized Products</h2>
            </Reveal>

            <div className="category-directory-grid">
              {relatedProducts.map((rel, index) => (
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
                      sizes={SIZES.third}
                    />
                  </div>
                  <div className="service-card-body">
                    <h3 className="service-card-title">{rel.shortTitle}</h3>
                    <p className="service-card-desc">{rel.intro}</p>
                    <Link href={rel.href} className="service-card-link">
                      View Specifications
                      <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Enquiry CTA */}
      <section className="inner-cta-band navy-grid-bg">
        <div className="container inner-cta-row">
          <div className="inner-cta-copy">
            <Eyebrow light>BOQ &amp; Custom Supply</Eyebrow>
            <h2 className="section-heading section-heading-on-dark">
              Need Ready Stock or Project Pricing?
            </h2>
            <p className="body-copy">
              Share your section sizes and coating specifications with PARCO Engineers
              for rapid dispatch from our Kalamboli facility.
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
