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
  title: "PARCO SITEGUARD — Site Barricade System",
  description:
    "PARCO SITEGUARD is a pre-engineered, modular, reusable bolt-on hot-dip galvanized site barricade framing system for highway, metro, and industrial sites.",
};

export default function SiteBarricadeSystemPage() {
  const product = getProductBySlug("site-barricade-system");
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
            { label: "Site Barricade System" },
          ]}
        />
        <ProductDetailView product={product} />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
