import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { ROUTES } from "@/lib/navigation";
import type { PortfolioProject } from "@/lib/projects-data";

interface ProjectsFilterGridProps {
  projects: PortfolioProject[];
}

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  return (
    <ProjectsStack
      projects={projects}
      linkHref={ROUTES.projects}
      linkVerb="View"
      mediaChamfer="both-lg"
    />
  );
}
