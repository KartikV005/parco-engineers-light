import { Reveal } from "@/components/common/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ProjectDetailItem } from "@/types";

interface RelatedProjectsProps {
  projects: ProjectDetailItem[];
}

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section className="inner-section">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>Infrastructure Portfolio</Eyebrow>
          <h2 className="section-heading">Related PARCO Projects</h2>
          <p className="section-subtitle">
            Explore more airports, ports, metro networks, thermal power plants, and
            industrial developments supplied by PARCO Engineers.
          </p>
        </Reveal>

        <div className="category-directory-grid">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={idx * 80}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
