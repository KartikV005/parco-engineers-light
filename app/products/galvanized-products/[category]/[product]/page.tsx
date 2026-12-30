import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ProductDetailView } from "@/components/sections/inner/ProductDetailView";
import { PageHero } from "@/components/sections/PageHero";
import { SITE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";
import {
  PRODUCTS,
  getCategoryBySlug,
  getProductBySlug,
} from "@/lib/products-data";

interface ProductDetailPageProps {
  params: Promise<{ category: string; product: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.filter((p) => p.categorySlug !== "special-systems").map(
    (p) => ({
      category: p.categorySlug,
      product: p.slug,
    }),
  );
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { category, product: productSlug } = await params;
  const product = getProductBySlug(productSlug);
  if (!product || product.categorySlug !== category) {
    return { title: "Product" };
  }

  return {
    title: product.name,
    description: product.intro,
  };
}

export default async function GalvanizedProductPage({
  params,
}: ProductDetailPageProps) {
  const { category: categorySlug, product: productSlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  const product = getProductBySlug(productSlug);

  if (!category || !product || product.categorySlug !== categorySlug) {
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
    category: category.name,
  };

  return (
    <VideoModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Header />

      <main>
        <PageHero
          title={product.name}
          subtitle={product.intro}
          breadcrumbs={[
            { label: "Products", href: ROUTES.products },
            { label: "Galvanized Product", href: ROUTES.galvanizedProducts },
            { label: category.name, href: category.href },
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
