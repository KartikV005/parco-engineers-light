import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import type { ProjectDetailItem } from "@/types";

interface ProjectCardProps {
  project: ProjectDetailItem;
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  return (
    <Reveal as="article" delay={delay} className="service-card chamfer-both-lg">
      <Link href={project.href} className="service-card-media">
        <span className="service-card-tag">{project.categoryLabel}</span>
        <Img
          className="service-card-bg"
          src={project.cardImage}
          alt={project.cardImageAlt}
          sizes={SIZES.third}
        />
      </Link>
      <div className="service-card-body">
        <h3 className="service-card-title">{project.title}</h3>
        <p className="service-card-desc">{project.shortDescription}</p>
        <Link href={project.href} className="service-card-link">
          View Project
          <ArrowRightIcon width={14} height={14} aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
