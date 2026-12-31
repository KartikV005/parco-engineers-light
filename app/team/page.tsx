import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { PartnersCarousel } from "@/components/sections/PartnersCarousel";
import { FounderSpotlight } from "@/components/sections/team/FounderSpotlight";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FULL_TEAM } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the leadership and operational team at PARCO Engineers (Mumbai) Pvt. Ltd.",
};

export default function TeamPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="about"
          title="Our Team"
          subtitle={getBreadcrumbBanner("about").subtitle}
          backgroundImage={getBreadcrumbBanner("about").backgroundImage}
          breadcrumbs={[
            { label: "About Us", href: ROUTES.about },
            { label: "Our Team" },
          ]}
        />
        <FounderSpotlight />

        <section className="team-section" id="team">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Our Team</Eyebrow>
              <h2 className="section-heading">
                Experienced People Behind Every Dispatch
              </h2>
              <p className="section-subtitle">
                Meet the leadership and operational specialists driving{" "}
                <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong>
              </p>
            </Reveal>

            <TeamGrid members={FULL_TEAM} stagger={70} genericSocialLabels />
          </div>
        </section>

        <section className="join-team-section">
          <div className="container">
            <Reveal className="join-team-card chamfer-both-lg">
              <Eyebrow centered light>
                Join PARCO
              </Eyebrow>
              <h2 className="section-heading section-heading-light">
                Build India&apos;s Infrastructure With Us
              </h2>
              <p className="body-copy body-copy-light join-team-copy">
                Explore roles across production, quality control, sales engineering,
                and yard logistics at <strong>PARCO Engineers</strong>.
              </p>
              <Link href={ROUTES.careers} className="btn btn-primary btn-body">
                View Open Roles
              </Link>
            </Reveal>
          </div>
        </section>

        <WhyChooseUs />
        <PartnersCarousel />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
