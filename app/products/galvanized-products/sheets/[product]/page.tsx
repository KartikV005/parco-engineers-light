import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ProductDetailView } from "@/components/sections/inner/ProductDetailView";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { SITE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";
import { SHEET_PRODUCTS, getProductBySlug } from "@/lib/products-data";

interface SheetProductPageProps {
  params: Promise<{ product: string }>;
}

export function generateStaticParams() {
  return SHEET_PRODUCTS.map((p) => ({
    product: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: SheetProductPageProps): Promise<Metadata> {
  const { product: productSlug } = await params;
  const product = getProductBySlug(productSlug);
  if (!product || product.categorySlug !== "sheets") {
    return { title: "Sheet Product" };
  }

  return {
    title: product.name,
    description: product.intro,
  };
}

export default async function SheetProductDetailPage({
  params,
}: SheetProductPageProps) {
  const { product: productSlug } = await params;
  const product = getProductBySlug(productSlug);

  if (!product || product.categorySlug !== "sheets") {
    notFound();
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${SITE.url}${product.image}`,
    brand: {
      "@type": "Brand",
      name: SITE.shortName,
    },
    category: "Additional Sheet Catalogue",
  };

  return (
    <VideoModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Header />

      <main>
        <BreadcrumbBanner
          section="products"
          title={product.name}
          subtitle={product.intro}
          backgroundImage={getBreadcrumbBanner("products").backgroundImage}
          breadcrumbs={[
            { label: "Products", href: ROUTES.products },
            { label: "Galvanized Product", href: ROUTES.galvanizedProducts },
            { label: "Additional Sheet Catalogue", href: ROUTES.sheets },
            { label: product.shortTitle },
          ]}
        />
        <ProductDetailView product={product} />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
