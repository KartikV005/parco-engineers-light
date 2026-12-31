import type { Metadata } from "next";

import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { Achievements } from "@/components/sections/Achievements";
import { CapabilitiesSection } from "@/components/sections/home/CapabilitiesSection";
import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { OurProcess } from "@/components/sections/services/OurProcess";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore PARCO Engineers' hot-dip galvanizing, steel fabrication, manufacturing infrastructure, crane material handling, ISO quality control, and logistics capabilities.",
};

export default function CapabilitiesPage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="about"
          title="Capabilities"
          subtitle="Hot-dip galvanizing, structural fabrication, crane handling, ISO quality control, and pan-India logistics."
          backgroundImage={getBreadcrumbBanner("about").backgroundImage}
          breadcrumbs={[
            { label: "About Us", href: "/about-us" },
            { label: "Capabilities" },
          ]}
        />
        <div id="capabilities-list">
          <CapabilitiesSection />
        </div>
        <WhyChooseUs />
        <OurProcess />
        <Achievements />
      </main>

      <Footer solutionsHref="#capabilities-list" />
      <BackToTop />
    </VideoModalProvider>
  );
}
