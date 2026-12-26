import type { CSSProperties } from "react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { HISTORY_TIMELINE } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";

export function OurHistory() {
  return (
    <section className="history-section" id="history">
      <div className="container history-grid">
        <div className="history-left">
          <Eyebrow>Our Journey</Eyebrow>
          <h2 className="section-heading">
            Building Corrosion-Free Infrastructure Since 1999
          </h2>
          <p className="about-lead history-desc">
            <strong>PARCO Engineers (Mumbai) Pvt. Ltd.</strong> has grown from an
            infrastructure steel supplier into an integrated manufacturer of
            hot-dip galvanized steel products and solar mounting structures.
          </p>

          <div className="history-video-frame chamfer-both-lg">
            <Img
              src="/assets/parco/team-parco.jpg"
              alt="PARCO Engineers team at Kalamboli manufacturing unit"
              sizes={SIZES.half}
            />
          </div>
        </div>

        <div className="history-timeline">
          {HISTORY_TIMELINE.map((entry, index) => (
            <article
              className="timeline-card"
              key={entry.year}
              style={{ "--t-index": index } as CSSProperties}
            >
              <div className="timeline-card-year">{entry.year}</div>
              <div className="timeline-card-body">
                <h3 className="timeline-card-title">{entry.title}</h3>
                <p className="timeline-card-text">{entry.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
