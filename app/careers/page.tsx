import type { Metadata } from "next";

import { Reveal } from "@/components/common/Reveal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { CareersIntro } from "@/components/sections/careers/CareersIntro";
import { OpenPositions } from "@/components/sections/careers/OpenPositions";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { PartnersCarousel } from "@/components/sections/PartnersCarousel";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FAQS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore careers in production, galvanizing quality control, technical sales, and logistics at PARCO Engineers (Mumbai) Pvt. Ltd.",
};

export default function CareersPage() {
  return (
    <>
      <Header />

      <main>
        <BreadcrumbBanner
          section="about"
          title="Careers"
          subtitle={getBreadcrumbBanner("about").subtitle}
          backgroundImage={getBreadcrumbBanner("about").backgroundImage}
          breadcrumbs={[
            { label: "About Us", href: "/about-us" },
            { label: "Careers" },
          ]}
        />
        <CareersIntro />
        <PartnersCarousel />
        <OpenPositions />

        <section className="faq-section" id="faq">
          <div className="container">
            <Reveal className="section-header-center">
              <Eyebrow centered>Common Questions</Eyebrow>
              <h2 className="section-heading">
                Frequently Asked Questions
              </h2>
              <p className="section-subtitle">
                Answers about <strong>PARCO Engineers</strong>, our ISO-certified
                manufacturing, SolSun solar structures, and career opportunities.
              </p>
            </Reveal>

            <FaqAccordion items={FAQS} />
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
