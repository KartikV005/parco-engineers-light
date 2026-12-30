import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ApplicationDetailView } from "@/components/sections/inner/ApplicationDetailView";
import { PageHero } from "@/components/sections/PageHero";
import { getApplicationBySlug } from "@/lib/applications-data";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Data Center Solutions",
  description:
    "Hot-dip galvanized cable trays, unistrut channels, slotted angles, and earthing conductors engineered for continuous-uptime data centers and digital telecom networks.",
};

export default function DataCenterSolutionsPage() {
  const solution = getApplicationBySlug("data-center-solutions");
  if (!solution) notFound();

  return (
    <VideoModalProvider>
      <Header />

      <main>
        <PageHero
          title={solution.name}
          subtitle={solution.intro}
          backgroundImage={solution.heroImage}
          breadcrumbs={[
            { label: "Application Range", href: ROUTES.applicationRange },
            { label: "Data Center Solutions" },
          ]}
        />
        <ApplicationDetailView solution={solution} />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
