import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import type { Project } from "@/types";

import type { CSSProperties } from "react";

interface ProjectsStackProps {
  projects: Project[];
  linkHref: string;
  linkVerb?: string;
  mediaChamfer?: "tl-lg" | "both-lg";
}

/**
 * Sticky stacking project cards with navy gradient image overlays,
 * category labels, and hover zoom transitions.
 */
export function ProjectsStack({
  projects,
  linkHref,
  linkVerb = "View",
  mediaChamfer = "tl-lg",
}: ProjectsStackProps) {
  return (
    <div className="projects-stack">
      {projects.map((project, index) => {
        const categoryLabel = project.meta[0]?.value;
        const targetHref = project.href ?? linkHref;

        return (
          <Reveal
            as="article"
            delay={Math.min(index * 70, 210)}
            className="project-card"
            key={project.code}
            style={{ "--stack-index": index } as CSSProperties}
          >
            <div className="project-card-top">
              <span className="project-code">{project.code}</span>
              <Link
                href={targetHref}
                className="icon-btn-chamfer"
                aria-label={`${linkVerb} ${project.city} project`}
              >
                <ArrowUpRightIcon />
              </Link>
            </div>
            <div className="project-card-content">
              <div className="project-info">
                <div>
                  <h3 className="project-city">
                    <Link href={targetHref}>{project.city}</Link>
                  </h3>
                  <p className="project-desc">{project.description}</p>
                </div>
                <dl className="project-meta">
                  {project.meta.map((row) => (
                    <div className="project-meta-row" key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <Link
                href={targetHref}
                className={`project-media chamfer-${mediaChamfer}`}
                aria-label={`View ${project.city} project details`}
              >
                <Img src={project.image} alt={project.imageAlt} sizes={SIZES.half} />
                <div className="project-media-overlay" aria-hidden="true" />
                {categoryLabel && (
                  <span className="project-media-badge">{categoryLabel}</span>
                )}
              </Link>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
