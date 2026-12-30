import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ProductDetailView } from "@/components/sections/inner/ProductDetailView";
import { PageHero } from "@/components/sections/PageHero";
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
        <PageHero
          title={product.name}
          subtitle={product.intro}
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
