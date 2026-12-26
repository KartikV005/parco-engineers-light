import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SolSunSection } from "@/components/sections/home/SolSunSection";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PARCO_PRODUCTS, PROJECTS, SITE } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore PARCO Engineers' hot-dip galvanized steel angles, GI channels & beams, earthing flats & rods, galvanized plates, cable trays, gratings, handrails, SolSun solar structures, sheets, and structural steel.",
};

const PRODUCT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "PARCO Engineers Product Catalog",
  itemListElement: PARCO_PRODUCTS.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: product.title,
      description: product.description,
      image: `${SITE.url}${product.image}`,
      brand: { "@type": "Brand", name: SITE.shortName },
    },
  })),
};

export default function ProductsPage() {
  return (
    <VideoModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_SCHEMA) }}
      />
      <Header />

      <main>
        <PageHero title="Our Products" />

        <section className="services-section" id="products-catalog">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>350+ Product SKUs</Eyebrow>
              <h2 className="section-heading">OUR PRODUCTS</h2>
              <p className="section-subtitle">
                Engineered steel products designed for strength, durability and
                dependable industrial performance.
              </p>
            </Reveal>

            <div className="services-grid">
              {PARCO_PRODUCTS.map((product, index) => (
                <div
                  id={product.slug}
                  key={product.slug ?? product.title}
                  style={{ scrollMarginTop: "116px" }}
                >
                  <ServiceCard
                    service={{ ...product, href: ROUTES.contact }}
                    delay={(index % 4) * 80}
                    sizes={SIZES.quarter}
                  />
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: "48px" }}>
              <Link href={ROUTES.contact} className="btn btn-primary btn-body">
                Request Technical Catalogue &amp; Quote
              </Link>
            </div>
          </div>
        </section>

        <SolSunSection />

        <section className="projects-section" id="projects">
          <div className="container">
            <Reveal className="projects-header-row">
              <div className="projects-header-left">
                <Eyebrow>Field Proven</Eyebrow>
                <h2 className="section-heading">Projects Powered by PARCO Steel</h2>
              </div>
              <div className="projects-header-right">
                <p className="body-copy">
                  Supporting India&apos;s infrastructure growth with dependable
                  galvanized steel products and engineering solutions.
                </p>
              </div>
            </Reveal>

            <ProjectsStack
              projects={PROJECTS.slice(0, 3)}
              linkHref={ROUTES.contact}
              linkVerb="Enquire about"
              mediaChamfer="both-lg"
            />
          </div>
        </section>
      </main>

      <Footer solutionsHref={ROUTES.capabilities} />
      <BackToTop />
    </VideoModalProvider>
  );
}
