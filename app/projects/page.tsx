import type { Metadata } from "next";
import Link from "next/link";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ProjectsFilterGrid } from "@/components/sections/inner/ProjectsFilterGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon } from "@/components/ui/icons";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { ROUTES } from "@/lib/navigation";
import { PORTFOLIO_PROJECTS } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore PARCO Engineers' verified infrastructure, metro rail, container port, thermal power, real estate, and healthcare galvanized steel project references across India.",
};

export default function ProjectsPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="projects"
          title={getBreadcrumbBanner("projects").title}
          subtitle={getBreadcrumbBanner("projects").subtitle}
          backgroundImage={getBreadcrumbBanner("projects").backgroundImage}
          breadcrumbs={[{ label: "Projects" }]}
        />

        <section className="projects-page-section" id="projects">
          <div className="projects-top-band dot-grid-bg">
            <div className="projects-bottom-cut" aria-hidden="true" />
            <div className="container projects-top-inner">
              <Reveal className="projects-header-row projects-header-dark">
                <div className="projects-header-left">
                  <Eyebrow light>Our Projects</Eyebrow>
                  <h2 className="section-heading section-heading-light">
                    TRANSFORMING INFRASTRUCTURE ACROSS INDIA
                  </h2>
                </div>
                <div className="projects-header-right">
                  <p className="body-copy body-copy-light">
                    Supporting landmark airports, ports, metro lines, thermal power
                    stations, and smart townships with ASTM A123 &amp; ISO 1461
                    galvanized steel.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="container projects-page-stack-wrap">
            <ProjectsFilterGrid projects={PORTFOLIO_PROJECTS} />
          </div>
        </section>

        <WhyChooseUs />

        <section className="inner-cta-band navy-grid-bg">
          <div className="container inner-cta-row">
            <div className="inner-cta-copy">
              <Eyebrow light>Trusted Across 1,500+ Clients</Eyebrow>
              <h2 className="section-heading section-heading-on-dark">
                Supplying Strength to Your Next Infrastructure Milestone
              </h2>
              <p className="body-copy">
                Discuss your project BOQ with PARCO Engineers for ready-stock dispatch
                or custom hot-dip galvanized fabrication.
              </p>
            </div>
            <Link href={ROUTES.contact} className="btn btn-primary btn-body">
              <span>Request a Quote</span>
              <ArrowRightIcon width={15} height={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <Testimonials
          extraBottomPadding
          mirrored
          viewAllHref={ROUTES.contact}
        />
      </main>

      <Footer testimonialsHref="#testimonials" />
      <BackToTop />
    </VideoModalProvider>
  );
}
