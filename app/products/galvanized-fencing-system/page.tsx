import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ProductDetailView } from "@/components/sections/inner/ProductDetailView";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { ROUTES } from "@/lib/navigation";
import { getProductBySlug } from "@/lib/products-data";

export const metadata: Metadata = {
  title: "PARCO FARMGUARD — Galvanized Fencing System",
  description:
    "PARCO FARMGUARD offers heavy-duty hot-dip galvanized fencing angles and boundary support structures engineered for solar farms, warehouses, agriculture, and highways.",
};

export default function GalvanizedFencingSystemPage() {
  const product = getProductBySlug("galvanized-fencing-system");
  if (!product) notFound();

  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="products"
          title={product.name}
          subtitle={product.intro}
          backgroundImage={getBreadcrumbBanner("products").backgroundImage}
          breadcrumbs={[
            { label: "Products", href: ROUTES.products },
            { label: "Galvanized Fencing System" },
          ]}
        />
        <ProductDetailView product={product} />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
