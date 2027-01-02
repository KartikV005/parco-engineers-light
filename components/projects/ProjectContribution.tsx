import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CheckBoldIcon, ShieldCheckIcon } from "@/components/ui/icons";
import type { ProjectDetailItem } from "@/types";

interface ProjectContributionProps {
  project: ProjectDetailItem;
}

export function ProjectContribution({ project }: ProjectContributionProps) {
  const { parcoContribution } = project;

  return (
    <section className="inner-section">
      <div className="container">
        <Reveal className="project-contribution-card chamfer-both-lg">
          <div className="project-contribution-grid">
            <div className="project-contribution-main">
              <Eyebrow>PARCO&apos;s Contribution</Eyebrow>
              <h2 className="section-heading" style={{ fontSize: "clamp(32px, 3.2vw, 46px)", marginTop: "8px" }}>
                {parcoContribution.headline}
              </h2>
              <p className="body-copy" style={{ marginTop: "14px" }}>
                {parcoContribution.summary}
              </p>

              <div className="highlights-check-grid" style={{ gridTemplateColumns: "1fr", marginTop: "20px" }}>
                {parcoContribution.scopePoints.map((point) => (
                  <div className="highlights-check-item" key={point}>
                    <span className="highlights-check-badge" aria-hidden="true">
                      <CheckBoldIcon width={13} height={13} />
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="project-protection-box chamfer-tl-sm">
              <div className="project-protection-head">
                <span className="project-protection-icon" aria-hidden="true">
                  <ShieldCheckIcon width={24} height={24} />
                </span>
                <div>
                  <span className="project-protection-tag">Galvanizing Advantage</span>
                  <h3>Corrosion Protection &amp; Environment</h3>
                </div>
              </div>
              <p className="body-copy">{parcoContribution.corrosionProtection}</p>

              {parcoContribution.contractorValue && (
                <div className="project-partner-callout">
                  <span>{parcoContribution.contractorLabel ?? "Associated Organization"}</span>
                  <strong>{parcoContribution.contractorValue}</strong>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
