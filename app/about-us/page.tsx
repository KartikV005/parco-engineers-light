import type { Metadata } from "next";
import Link from "next/link";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { AboutWhoWeAre } from "@/components/sections/about/AboutWhoWeAre";
import { KeyStats } from "@/components/sections/about/KeyStats";
import { OurHistory } from "@/components/sections/about/OurHistory";
import { Achievements } from "@/components/sections/Achievements";
import { PartnersCarousel } from "@/components/sections/PartnersCarousel";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon, CheckBoldIcon } from "@/components/ui/icons";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { LEADERSHIP_TEAM } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

const PARCO_USPS = [
  "Ready Stock of M.S. and Galvanized Materials",
  "In-house Designing Department",
  "3 Overhead Cranes for Heavy Material Handling",
  "50-Ton Weigh Bridge at Facility",
  "On-Site Solar Power System",
  "Dedicated Own Logistics Department",
];

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about PARCO Engineers (Mumbai) Pvt. Ltd., established in 1999, specializing in hot-dip galvanized steel manufacturing, fabrication, and ISO-certified quality.",
};

export default function AboutUsPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="about"
          title={getBreadcrumbBanner("about").title}
          subtitle={getBreadcrumbBanner("about").subtitle}
          backgroundImage={getBreadcrumbBanner("about").backgroundImage}
          breadcrumbs={[{ label: "About Us" }]}
        />
        <AboutWhoWeAre />
        <KeyStats />

        {/* CORE STRENGTHS & MANUFACTURING INFRASTRUCTURE */}
        <section className="inner-section inner-section--alt" id="strengths">
          <div className="container">
            <Reveal className="section-header-center" style={{ marginBottom: "32px" }}>
              <Eyebrow centered>Infrastructure &amp; USPs</Eyebrow>
              <h2 className="section-heading">Core Strengths &amp; Plant Facilities</h2>
              <p className="section-subtitle">
                Engineered for 24/7 dispatch readiness and dependable hot-dip
                galvanized supply across India.
              </p>
            </Reveal>

            <div className="category-directory-grid">
              {PARCO_USPS.map((usp, index) => (
                <Reveal
                  key={usp}
                  delay={(index % 3) * 70}
                  className="app-challenge-card"
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <span className="highlights-check-badge" aria-hidden="true">
                    <CheckBoldIcon width={14} height={14} />
                  </span>
                  <span style={{ fontWeight: 600, color: "var(--color-navy-dark)" }}>
                    {usp}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <PartnersCarousel />
        <OurHistory />
        <Achievements />

        {/* LEADERSHIP TEAM */}
        <section className="team-section about-team-section" id="team">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Leadership</Eyebrow>
              <h2 className="section-heading">
                Leadership Driving Engineering Reliability
              </h2>
              <p className="section-subtitle">
                Meet the leadership team guiding{" "}
                <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong> across
                manufacturing, quality, and infrastructure supply.
              </p>
            </Reveal>

            <TeamGrid members={LEADERSHIP_TEAM} />
          </div>
        </section>

        <section className="inner-cta-band navy-grid-bg">
          <div className="container inner-cta-row">
            <div className="inner-cta-copy">
              <Eyebrow light>Work With PARCO</Eyebrow>
              <h2 className="section-heading section-heading-on-dark">
                Partner With a Corrosion-Free Steel Leader Since 1999
              </h2>
              <p className="body-copy">
                Explore our ASTM A123 &amp; ISO 1461 galvanized product catalog or
                connect directly with our Vidyavihar corporate and Kalamboli plant teams.
              </p>
            </div>
            <Link href={ROUTES.contact} className="btn btn-primary btn-body">
              <span>Contact Our Team</span>
              <ArrowRightIcon width={15} height={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer learnMoreHref="#history" />
      <BackToTop />
    </VideoModalProvider>
  );
}
