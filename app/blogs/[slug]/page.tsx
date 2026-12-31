import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { BlogDetailView } from "@/components/sections/inner/BlogDetailView";
import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import { BLOG_POSTS, getBlogBySlug } from "@/lib/blogs-data";
import { SITE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Blog Article" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    description: post.excerpt,
    image: `${SITE.url}${post.image}`,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <VideoModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Header />

      <main>
        <BreadcrumbBanner
          section="blogs"
          title={post.title}
          subtitle={`${post.category} • Published ${post.dateLabel}`}
          backgroundImage={getBreadcrumbBanner("blogs").backgroundImage}
          breadcrumbs={[
            { label: "Blogs", href: ROUTES.blogs },
            { label: post.title },
          ]}
        />
        <BlogDetailView post={post} />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
