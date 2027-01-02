import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { ProjectStatistic } from "@/types";

interface ProjectStatsProps {
  stats: ProjectStatistic[];
}

export function ProjectStats({ stats }: ProjectStatsProps) {
  if (stats.length === 0) return null;

  return (
    <section className="project-stats-band navy-grid-bg" aria-label="Verified Project Statistics">
      <div className="container">
        <Reveal className="section-header-center" style={{ marginBottom: "36px" }}>
          <Eyebrow centered light>Verified Project Figures</Eyebrow>
          <h2 className="section-heading section-heading-on-dark">
            Supply &amp; Execution Metrics
          </h2>
        </Reveal>

        <div className="project-stats-grid">
          {stats.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 70}
              className="project-stat-card chamfer-tl-sm"
            >
              <div className="project-stat-value">{stat.value}</div>
              <div className="project-stat-label">{stat.label}</div>
              {stat.detail && <div className="project-stat-detail">{stat.detail}</div>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
