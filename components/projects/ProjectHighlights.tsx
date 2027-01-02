import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ShieldCheckIcon } from "@/components/ui/icons";
import type { ProjectHighlightItem } from "@/types";

interface ProjectHighlightsProps {
  highlights: ProjectHighlightItem[];
}

export function ProjectHighlights({ highlights }: ProjectHighlightsProps) {
  if (highlights.length === 0) return null;

  return (
    <section className="inner-section inner-section--warm">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>Engineering Value</Eyebrow>
          <h2 className="section-heading">Project Highlights</h2>
        </Reveal>

        <div className="project-highlights-grid">
          {highlights.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 70}
              className="project-highlight-card chamfer-tl-sm"
            >
              <span className="project-protection-icon" aria-hidden="true">
                <ShieldCheckIcon width={22} height={22} />
              </span>
              <h3>{item.title}</h3>
              <p className="body-copy">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
