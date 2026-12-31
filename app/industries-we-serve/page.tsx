import type { Metadata } from "next";

import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { IndustriesHero } from "@/components/sections/industries/IndustriesHero";
import { Sustainability } from "@/components/sections/industries/Sustainability";
import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { Testimonials } from "@/components/sections/Testimonials";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "PARCO Engineers serves Infrastructure, Power & Energy, Solar Energy, Railways & Metro, Industrial Manufacturing, Construction, Ports & Logistics, and Electrical & Utilities.",
};

export default function IndustriesWeServePage() {
  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="applications"
          title="Industries We Serve"
          subtitle={getBreadcrumbBanner("applications").subtitle}
          backgroundImage={getBreadcrumbBanner("applications").backgroundImage}
          breadcrumbs={[
            { label: "Application Range", href: ROUTES.applicationRange },
            { label: "Industries We Serve" },
          ]}
        />
        <IndustriesHero />
        <Sustainability />
        <Testimonials
          extraBottomPadding
          mirrored
          viewAllHref={ROUTES.projects}
        />
      </main>

      <Footer testimonialsHref="#testimonials" />
      <BackToTop />
    </VideoModalProvider>
  );
}
