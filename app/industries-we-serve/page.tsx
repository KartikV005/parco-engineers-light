import type { Metadata } from "next";

import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { IndustriesHero } from "@/components/sections/industries/IndustriesHero";
import { Sustainability } from "@/components/sections/industries/Sustainability";
import { PageHero } from "@/components/sections/PageHero";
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
        <PageHero title="Industries We Serve" />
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
