import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BreadcrumbBanner } from "@/components/common/BreadcrumbBanner";
import { VideoModalProvider } from "@/components/common/VideoModal";
import { BackToTop } from "@/components/footer/BackToTop";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { ProjectContribution } from "@/components/projects/ProjectContribution";
import { ProjectCTA } from "@/components/projects/ProjectCTA";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectHighlights } from "@/components/projects/ProjectHighlights";
import { ProjectOverview } from "@/components/projects/ProjectOverview";
import { ProjectProducts } from "@/components/projects/ProjectProducts";
import { ProjectStats } from "@/components/projects/ProjectStats";
import { RelatedProjects } from "@/components/projects/RelatedProjects";
import { getBreadcrumbBanner } from "@/data/breadcrumb-config";
import {
  PROJECTS_DATA,
  getProjectBySlug,
  getRelatedProjectsForProject,
} from "@/data/projects";
import { SITE } from "@/lib/content";
import { ROUTES } from "@/lib/navigation";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Details" };

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: {
      canonical: project.href,
    },
    openGraph: {
      title: `${project.title} | PARCO Engineers`,
      description: project.seoDescription,
      url: `${SITE.url}${project.href}`,
      images: [
        {
          url: `${SITE.url}${project.mainImage}`,
          alt: project.mainImageAlt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const relatedProjects = getRelatedProjectsForProject(project);
  const banner = getBreadcrumbBanner("projects");

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.seoDescription,
    url: `${SITE.url}${project.href}`,
    image: `${SITE.url}${project.mainImage}`,
    about: project.categoryLabel,
    locationCreated: {
      "@type": "Place",
      name: project.location,
    },
    creator: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <VideoModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <Header />

      <main>
        <BreadcrumbBanner
          section="projects"
          title={project.title}
          subtitle={`${project.categoryLabel} • ${project.location}`}
          backgroundImage={banner.backgroundImage}
          breadcrumbs={[
            { label: "Projects", href: ROUTES.projects },
            { label: project.title },
          ]}
        />

        <ProjectHero project={project} />
        <ProjectOverview project={project} />
        <ProjectContribution project={project} />
        <ProjectStats stats={project.projectStatistics} />
        <ProjectProducts items={project.productsSupplied} />
        <ProjectGallery images={project.gallery} projectTitle={project.title} />
        <ProjectHighlights highlights={project.highlights} />
        <RelatedProjects projects={relatedProjects} />
        <ProjectCTA />
      </main>

      <Footer />
      <BackToTop />
    </VideoModalProvider>
  );
}
