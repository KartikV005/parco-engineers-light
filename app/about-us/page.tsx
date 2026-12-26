import type { Metadata } from "next";

import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { AboutWhoWeAre } from "@/components/sections/about/AboutWhoWeAre";
import { KeyStats } from "@/components/sections/about/KeyStats";
import { OurHistory } from "@/components/sections/about/OurHistory";
import { Achievements } from "@/components/sections/Achievements";
import { PageHero } from "@/components/sections/PageHero";
import { PartnersCarousel } from "@/components/sections/PartnersCarousel";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LEADERSHIP_TEAM } from "@/lib/content";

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
        <PageHero title="About Us" />
        <AboutWhoWeAre />
        <KeyStats />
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
      </main>

      <Footer learnMoreHref="#history" />
      <BackToTop />
    </VideoModalProvider>
  );
}
