import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ApplicationDetailView } from "@/components/sections/inner/ApplicationDetailView";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { getApplicationBySlug } from "@/lib/applications-data";
import { ROUTES } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Warehouse Infrastructure Solutions",
  description:
    "Hot-dip galvanized I-beams, channels, anti-slip chequered plates, gratings, handrails, and cable trays engineered for modern logistics and warehouse hubs.",
};

export default function WarehouseInfrastructureSolutionsPage() {
  const solution = getApplicationBySlug("warehouse-infrastructure-solutions");
  if (!solution) notFound();

  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="applications"
          title={solution.name}
          subtitle={solution.intro}
          backgroundImage={getBreadcrumbBanner("applications").backgroundImage}
          breadcrumbs={[
            { label: "Application Range", href: ROUTES.applicationRange },
            { label: "Warehouse Infrastructure Solutions" },
          ]}
        />
        <ApplicationDetailView solution={solution} />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
