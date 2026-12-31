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
import { APPLICATION_SOLUTIONS } from "@/lib/applications-data";
import { PARCO_INDUSTRIES } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Application Range",
  description:
    "Explore PARCO Engineers' specialized hot-dip galvanized steel application range for Data Center Solutions and Modern Warehouse Infrastructure across India.",
};

export default function ApplicationRangePage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="applications"
          title={getBreadcrumbBanner("applications").title}
          subtitle={getBreadcrumbBanner("applications").subtitle}
          backgroundImage={getBreadcrumbBanner("applications").backgroundImage}
          breadcrumbs={[{ label: "Application Range" }]}
        />

        {/* Core Featured Applications: Data Centers & Warehouses */}
        <section className="inner-section inner-section--alt">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Specialized Solutions</Eyebrow>
              <h2 className="section-heading">Core Infrastructure Applications</h2>
              <p className="section-subtitle">
                Engineered steel solutions combining 86+ micron molten zinc protection
                with structural strength across continuous-uptime facilities.
              </p>
            </Reveal>

            <div className="app-cards-grid">
              {APPLICATION_SOLUTIONS.map((sol, idx) => (
                <Reveal
                  as="article"
                  key={sol.slug}
                  delay={idx * 90}
                  className="service-card chamfer-both-lg"
                >
                  <div className="service-card-media">
                    <span className="service-card-tag">{sol.eyebrow}</span>
                    <Img
                      className="service-card-bg"
                      src={sol.heroImage}
                      alt={sol.heroAlt}
                      sizes={SIZES.half}
                    />
                  </div>
                  <div className="service-card-body">
                    <h3 className="service-card-title">{sol.name}</h3>
                    <p className="service-card-desc">{sol.intro}</p>
                    <Link href={sol.href} className="service-card-link">
                      Explore Solution
                      <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Broader Industries Served */}
        <section className="inner-section">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Industrial Sectors</Eyebrow>
              <h2 className="section-heading">Industries Using PARCO Galvanized Steel</h2>
            </Reveal>

            <div className="services-grid">
              {PARCO_INDUSTRIES.map((ind, idx) => (
                <Reveal
                  as="article"
                  key={ind.title}
                  delay={(idx % 4) * 70}
                  className="service-card chamfer-both-lg"
                >
                  <div className="service-card-media">
                    <Img
                      className="service-card-bg"
                      src={ind.image}
                      alt={ind.imageAlt}
                      sizes={SIZES.quarter}
                    />
                  </div>
                  <div className="service-card-body">
                    <h3 className="service-card-title">{ind.title}</h3>
                    <p className="service-card-desc">{ind.description}</p>
                    <Link href={ROUTES.contact} className="service-card-link">
                      Enquire Sector Supply
                      <ArrowRightIcon width={14} height={14} aria-hidden="true" />
                    </Link>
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
