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
import { MAIN_PRODUCT_CATEGORIES } from "@/lib/products-data";

export const metadata: Metadata = {
  title: "Products | PARCO Engineers",
  description:
    "Explore PARCO Engineers' three primary product categories: Galvanized Product, Site Barricade System (SITEGUARD), and Galvanized Fencing System (FARMGUARD).",
};

export default function ProductsPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="products"
          title={getBreadcrumbBanner("products").title}
          subtitle={getBreadcrumbBanner("products").subtitle}
          backgroundImage={getBreadcrumbBanner("products").backgroundImage}
          breadcrumbs={[{ label: "Products" }]}
        />

        <section className="inner-section inner-section--alt" id="products-catalog">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Product Categories</Eyebrow>
              <h2 className="section-heading">Explore Our Product Range</h2>
              <p className="section-subtitle">
                Select a core product division below to browse categories, technical
                specifications, and standard galvanized sizes.
              </p>
            </Reveal>

            <div className="category-directory-grid">
              {MAIN_PRODUCT_CATEGORIES.map((category, index) => (
                <Reveal
                  as="article"
                  key={category.id}
                  delay={index * 80}
                  className="service-card chamfer-both-lg"
                >
                  <Link
                    href={category.href}
                    className="service-card-media service-card-media--studio"
                  >
                    <Img
                      className="service-card-bg service-card-bg--contain"
                      src={category.image}
                      alt={category.imageAlt}
                      sizes={SIZES.third}
                    />
                  </Link>
                  <div className="service-card-body">
                    <h3 className="service-card-title">{category.name}</h3>
                    <p className="service-card-desc">{category.description}</p>
                    <div style={{ marginTop: "auto", paddingTop: "8px" }}>
                      <Link href={category.href} className="btn btn-primary btn-body">
                        <span>{category.ctaLabel}</span>
                        <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
