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
import { SHEET_PRODUCTS } from "@/lib/products-data";

export const metadata: Metadata = {
  title: "Additional Sheet Catalogue | Galvanized Product",
  description:
    "Explore Galvanized Plain Sheets (GP), TATA Astrum Super HR Sheets, and TATA Steelium Super CR Sheets supplied by PARCO Engineers.",
};

export default function AdditionalSheetsPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="products"
          title="Additional Sheet Catalogue"
          subtitle="Galvanized Plain (GP), Hot-Rolled (TATA Astrum), and Cold-Rolled (TATA Steelium) steel sheets from the PARCO Engineers catalogue."
          backgroundImage={getBreadcrumbBanner("products").backgroundImage}
          breadcrumbs={[
            { label: "Products", href: ROUTES.products },
            { label: "Galvanized Product", href: ROUTES.galvanizedProducts },
            { label: "Additional Sheet Catalogue" },
          ]}
        />

        <section className="inner-section inner-section--alt">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Sheet Range</Eyebrow>
              <h2 className="section-heading">Available Steel &amp; GI Sheets</h2>
              <p className="section-subtitle">
                Select any sheet product line below to inspect verified thicknesses,
                IS specifications, and applications.
              </p>
            </Reveal>

            <div className="category-directory-grid">
              {SHEET_PRODUCTS.map((sheet, index) => (
                <Reveal
                  as="article"
                  key={sheet.slug}
                  delay={index * 80}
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
                    <h3 className="service-card-title">{sheet.name}</h3>
                    <p className="service-card-desc">{sheet.intro}</p>
                    <Link href={sheet.href} className="service-card-link">
                      View Specifications
                      <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="inner-cta-band navy-grid-bg">
          <div className="container inner-cta-row">
            <div className="inner-cta-copy">
              <Eyebrow light>Mill-Certified Supply</Eyebrow>
              <h2 className="section-heading section-heading-on-dark">
                Need Custom Sheet Cut-Sizes or Slitting?
              </h2>
              <p className="body-copy">
                Share your gauge, grade, and bundle quantities with PARCO Engineers
                for prompt pricing from Navi Mumbai.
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
