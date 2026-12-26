import type { Metadata } from "next";

import { Reveal } from "@/components/common/Reveal";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROJECTS_PAGE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore PARCO Engineers' verified infrastructure, metro rail, port, thermal power, and smart city galvanized steel supplies across India.",
};

export default function ProjectsPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <PageHero title="Our Projects" />

        <section className="projects-page-section" id="projects">
          <div className="projects-top-band dot-grid-bg">
            <div className="projects-bottom-cut" aria-hidden="true" />
            <div className="container projects-top-inner">
              <Reveal className="projects-header-row projects-header-dark">
                <div className="projects-header-left">
                  <Eyebrow light>Our Projects</Eyebrow>
                  <h2 className="section-heading section-heading-light">
                    OUR PROJECTS
                  </h2>
                </div>
                <div className="projects-header-right">
                  <p className="body-copy body-copy-light">
                    Supporting India&apos;s infrastructure growth with dependable
                    galvanized steel products and engineering solutions.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="container projects-page-stack-wrap">
            <ProjectsStack
              projects={PROJECTS_PAGE}
              linkHref={ROUTES.contact}
              linkVerb="Enquire about"
              mediaChamfer="both-lg"
            />
          </div>
        </section>

        <WhyChooseUs />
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
