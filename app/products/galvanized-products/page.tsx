import type { Metadata } from "next";
import Link from "next/link";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";
import {
  PRODUCT_CATEGORIES,
  SHEET_PRODUCTS,
  getProductsByCategorySlug,
} from "@/lib/products-data";

export const metadata: Metadata = {
  title: "Galvanized Product | PARCO Engineers",
  description:
    "Browse all 7 hot-dip galvanized product categories by PARCO Engineers: Structures, Earthing, Plates, Cable Tray System, Gratings, Handrail System, and Solar Structures.",
};

export default function GalvanizedProductsPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="products"
          title="Galvanized Product"
          subtitle="Hot-dip galvanized iron and steel solutions conforming to ASTM A123, BS EN ISO 1461, and IS 2629/2633/4759/6745 with minimum 86 microns zinc coating."
          backgroundImage={getBreadcrumbBanner("products").backgroundImage}
          breadcrumbs={[
            { label: "Products", href: ROUTES.products },
            { label: "Galvanized Product" },
          ]}
        />

        {/* 7 Galvanized Product Categories */}
        <section className="inner-section inner-section--alt">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>7 Core Categories</Eyebrow>
              <h2 className="section-heading">
                Galvanized Product Categories &amp; Specifications
              </h2>
              <p className="section-subtitle">
                Every structural, earthing, plate, cable management, grating,
                handrail, and solar profile is backed by Kalamboli ready stock and
                controlled molten-zinc galvanizing.
              </p>
            </Reveal>

            <div className="category-directory-grid">
              {PRODUCT_CATEGORIES.map((category, index) => {
                const items = getProductsByCategorySlug(category.slug);
                return (
                  <Reveal
                    as="article"
                    key={category.slug}
                    delay={(index % 3) * 70}
                    className="category-dir-card chamfer-both-lg"
                  >
                    <Link href={category.href} className="category-dir-thumb">
                      <Img
                        src={category.bannerImage}
                        alt={category.bannerAlt}
                        sizes={SIZES.third}
                      />
                    </Link>
                    <span className="product-detail-tag">{category.badge}</span>
                    <h3 className="category-dir-title">
                      <Link href={category.href}>{category.name}</Link>
                    </h3>
                    <p className="body-copy" style={{ fontSize: "14px" }}>
                      {category.intro}
                    </p>
                    <div className="category-dir-links">
                      {items.map((item) => (
                        <Link key={item.slug} href={item.href}>
                          <span>{item.shortTitle}</span>
                          <ArrowRightIcon width={13} height={13} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                    <div style={{ marginTop: "auto", paddingTop: "8px" }}>
                      <Link href={category.href} className="service-card-link">
                        Explore Category
                        <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Additional Catalogue Sheet Products */}
        <section className="inner-section" id="additional-sheet-products">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Additional Catalogue</Eyebrow>
              <h2 className="section-heading">
                Galvanized, HR &amp; CR Sheet Products
              </h2>
              <p className="section-subtitle">
                Mill-certified flat sheet products featured in the official PARCO
                Engineers catalogue for roofing, ducting, fabrication, and enclosures.
              </p>
            </Reveal>

            <div className="category-directory-grid">
              {SHEET_PRODUCTS.map((sheet, index) => (
                <Reveal
                  as="article"
                  key={sheet.slug}
                  delay={index * 70}
                  className="service-card chamfer-both-lg"
                >
                  <div className="service-card-media service-card-media--studio">
                    <span className="service-card-tag">{sheet.badge}</span>
                    <Img
                      className="service-card-bg service-card-bg--contain"
                      src={sheet.image}
                      alt={sheet.imageAlt}
                      sizes={SIZES.third}
                    />
                  </div>
                  <div className="service-card-body">
                    <h3 className="service-card-title">{sheet.shortTitle}</h3>
                    <p className="service-card-desc">{sheet.intro}</p>
                    <Link href={sheet.href} className="service-card-link">
                      View Specifications
                      <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="products-view-all">
              <Link
                href={ROUTES.sheets}
                className="btn btn-secondary-navy btn-body"
              >
                <span>View Sheet Catalogue Overview</span>
                <ArrowRightIcon width={15} height={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="inner-cta-band navy-grid-bg">
          <div className="container inner-cta-row">
            <div className="inner-cta-copy">
              <Eyebrow light>Technical Assistance</Eyebrow>
              <h2 className="section-heading section-heading-on-dark">
                Need Custom Fabrication &amp; Galvanizing?
              </h2>
              <p className="body-copy">
                Share your BOQ or drawings for pre-punched, hot-dip galvanized
                steel sections dispatched directly from Navi Mumbai.
              </p>
            </div>
            <Link href={ROUTES.contact} className="btn btn-primary btn-body">
              <span>Request a Quote</span>
              <ArrowRightIcon width={15} height={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
