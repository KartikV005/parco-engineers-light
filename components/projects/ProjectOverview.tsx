import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ProjectDetailItem } from "@/types";

interface ProjectOverviewProps {
  project: ProjectDetailItem;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section className="inner-section inner-section--alt">
      <div className="container detail-two-col">
        <Reveal className="detail-box chamfer-tl-sm">
          <Eyebrow>Project Overview</Eyebrow>
          <h2 className="section-heading" style={{ fontSize: "clamp(32px, 3vw, 44px)", marginTop: "6px", marginBottom: "16px" }}>
            Infrastructure Purpose &amp; Context
          </h2>
          <div className="project-overview-paragraphs">
            {project.overview.map((paragraph) => (
              <p className="body-copy" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={90} className="detail-box chamfer-tl-sm">
          <Eyebrow>Verified Profile</Eyebrow>
          <h3 style={{ marginTop: "6px", marginBottom: "14px" }}>Project Brief</h3>
          <dl className="project-meta">
            <div className="project-meta-row">
              <dt>Project Name</dt>
              <dd>{project.title}</dd>
            </div>
            <div className="project-meta-row">
              <dt>Sector</dt>
              <dd>{project.categoryLabel}</dd>
            </div>
            <div className="project-meta-row">
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
            {project.contractor && (
              <div className="project-meta-row">
                <dt>{project.parcoContribution.contractorLabel ?? "Key Partner"}</dt>
                <dd>{project.contractor}</dd>
              </div>
            )}
            <div className="project-meta-row">
              <dt>Standards</dt>
              <dd>ASTM A123 &middot; BS EN ISO 1461 &middot; IS 2629</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
