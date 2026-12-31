import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { CategoryView } from "@/components/sections/inner/CategoryView";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { ROUTES } from "@/lib/navigation";
import { PRODUCT_CATEGORIES, getCategoryBySlug } from "@/lib/products-data";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Galvanized Products" };

  return {
    title: `${category.name} | Galvanized Product`,
    description: category.intro,
  };
}

export default async function GalvanizedCategoryPage({
  params,
}: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <VideoModalProvider>
      <Header />

      <main>
        <BreadcrumbBanner
          section="products"
          title={category.name}
          subtitle={category.intro}
          backgroundImage={getBreadcrumbBanner("products").backgroundImage}
          breadcrumbs={[
            { label: "Products", href: ROUTES.products },
            { label: "Galvanized Product", href: ROUTES.galvanizedProducts },
            { label: category.name },
          ]}
        />
        <CategoryView category={category} />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
