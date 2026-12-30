import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { Achievements } from "@/components/sections/Achievements";
import { CapabilitiesSection } from "@/components/sections/home/CapabilitiesSection";
import { ContactSection } from "@/components/sections/home/ContactSection";
import { HeroFeatureBanner } from "@/components/sections/home/HeroFeatureBanner";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { IndustriesSection } from "@/components/sections/home/IndustriesSection";
import { LatestBlog } from "@/components/sections/home/LatestBlog";
import { SolSunSection } from "@/components/sections/home/SolSunSection";
import { WhoWeAre } from "@/components/sections/home/WhoWeAre";
import { PartnersCarousel } from "@/components/sections/PartnersCarousel";
import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon } from "@/components/ui/icons";
import {
  LEADERSHIP_TEAM,
  PARCO_PRODUCTS,
  PROJECTS,
  SITE,
} from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Home | PARCO Engineers (Mumbai) Pvt. Ltd.",
  description:
    "PARCO Engineers (Mumbai) Pvt. Ltd. — Hot-dip galvanized steel manufacturer and fabricator delivering angles, channels, cable trays, gratings, handrails, earthing systems, and SolSun solar mounting structures.",
};

const PRODUCT_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "PARCO Engineers Galvanized Steel Products",
  itemListElement: PARCO_PRODUCTS.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: product.title,
      description: product.description,
      image: `${SITE.url}${product.image}`,
      brand: {
        "@type": "Brand",
        name: SITE.shortName,
      },
    },
  })),
};

export default function HomePage() {
  return (
    <VideoModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_LIST_SCHEMA) }}
      />
      <Header />

      <main>
        <HomeHero />
        <HeroFeatureBanner />
        <WhoWeAre />
        <PartnersCarousel />

        {/* OUR PRODUCTS */}
        <section className="services-section" id="products">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Our Products</Eyebrow>
              <h2 className="section-heading">OUR PRODUCTS</h2>
              <p className="section-subtitle">
                Engineered steel products designed for strength, durability and
                dependable industrial performance.
              </p>
            </Reveal>

            <div className="services-grid">
              {PARCO_PRODUCTS.slice(0, 4).map((product, index) => (
                <ServiceCard
                  service={product}
                  delay={(index % 4) * 80}
                  key={product.slug ?? product.title}
                />
              ))}
            </div>

            <div className="products-view-all">
              <Link
                href={ROUTES.products}
                className="btn btn-primary btn-body btn-view-products"
              >
                <span>VIEW ALL PRODUCTS</span>
                <ArrowRightIcon width={16} height={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <SolSunSection />
        <IndustriesSection />

        {/* OUR PROJECTS (STICKY STACKING CARDS) */}
        <section className="projects-section" id="projects">
          <div className="container">
            <Reveal className="projects-header-row">
              <div className="projects-header-left">
                <Eyebrow>Our Projects</Eyebrow>
                <h2 className="section-heading">OUR PROJECTS</h2>
              </div>
              <div className="projects-header-right">
                <p className="body-copy">
                  Supporting India&apos;s infrastructure growth with dependable
                  galvanized steel products and engineering solutions.
                </p>
              </div>
            </Reveal>

            <ProjectsStack
              projects={PROJECTS}
              linkHref={ROUTES.projects}
              linkVerb="Explore"
            />
          </div>
        </section>

        <Achievements />
        <CapabilitiesSection />

        {/* LEADERSHIP TEAM */}
        <section className="team-section" id="team">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Leadership</Eyebrow>
              <h2 className="section-heading">
                Leadership Driving Engineering Reliability
              </h2>
              <p className="section-subtitle">
                Meet the leadership team guiding{" "}
                <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong> across
                manufacturing, sales, finance, and technical execution.
              </p>
            </Reveal>

            <TeamGrid members={LEADERSHIP_TEAM} />
          </div>
        </section>

        <Testimonials viewAllHref={ROUTES.projects} />
        <LatestBlog />
        <ContactSection />
      </main>

      <Footer
        learnMoreHref={ROUTES.about}
        testimonialsHref="#testimonials"
        blogHref="#blog"
      />
      <BackToTop />
    </VideoModalProvider>
  );
}
