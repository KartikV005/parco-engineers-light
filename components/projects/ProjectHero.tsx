import Link from "next/link";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRightIcon, CheckBoldIcon, MapPinIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";
import type { ProjectDetailItem } from "@/types";

interface ProjectHeroProps {
  project: ProjectDetailItem;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="inner-section project-hero-section">
      <div className="container category-overview-grid">
        <Reveal variant="left">
          <Eyebrow>{project.categoryLabel}</Eyebrow>
          <h2 className="section-heading">{project.title}</h2>
          <p className="body-copy" style={{ marginTop: "14px", fontSize: "17px", color: "var(--color-navy-dark)", fontWeight: 500 }}>
            {project.shortDescription}
          </p>

          <div className="project-location-pill">
            <MapPinIcon width={16} height={16} aria-hidden="true" />
            <span>{project.location}</span>
          </div>

          <div className="highlights-check-grid">
            {project.highlights.map((item) => (
              <div className="highlights-check-item" key={item.title}>
                <span className="highlights-check-badge" aria-hidden="true">
                  <CheckBoldIcon width={13} height={13} />
                </span>
                <span>{item.title}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "28px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link href={ROUTES.contact} className="btn btn-primary btn-body">
              <span>Enquire For Similar Project</span>
              <ArrowRightIcon width={15} height={15} aria-hidden="true" />
            </Link>
            <Link href={ROUTES.projects} className="btn btn-secondary-navy btn-body">
              <span>All PARCO Projects</span>
            </Link>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={100} className="project-detail-hero-media chamfer-both-lg">
          <Img
            src={project.mainImage}
            alt={project.mainImageAlt}
            sizes={SIZES.half}
            priority
          />
          <span className="project-media-badge">{project.code}</span>
        </Reveal>
      </div>
    </section>
  );
}
