import { Reveal } from "@/components/common/Reveal";
import { ProgressBar } from "@/components/sections/ProgressBar";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";

const METRICS = [
  { label: "ISO 9001:2015 Quality Compliance", percent: 100 },
  { label: "Zinc Bath Temperature Precision (450–460°C)", percent: 98 },
  { label: "Min. 86-Micron Coating Coverage", percent: 96 },
  { label: "Ready-Stock Fulfillment Readiness", percent: 95 },
];

export function Sustainability() {
  return (
    <section className="sustainability-section" id="sustainability">
      <div className="container sustainability-grid">
        <Reveal variant="left" className="sustainability-media">
          <div className="sustain-photo chamfer-both-lg">
            <Img
              src="/assets/parco/galvanization-process.jpg"
              alt="Hot-dip galvanizing bath tanks at PARCO facility"
              sizes={SIZES.half}
            />
          </div>
          <div className="sustain-overlay-wrap">
            <div className="sustain-overlay-card chamfer-both-sm">
              <h3 className="sustain-overlay-title">Corrosion-Free Longevity</h3>
              <p className="sustain-overlay-text">
                Hot-dip galvanizing extends structural steel life beyond 25 years,
                reducing replacement waste and supporting LEED-aligned green builds.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="sustainability-content">
          <Eyebrow>Quality &amp; Environment</Eyebrow>
          <h2 className="section-heading">
            Engineered Protection &amp; ISO 14001 Stewardship
          </h2>
          <p className="body-copy">
            <strong>PARCO Engineers</strong> operates under ISO 14001:2015
            environmental management and ISO 45001:2018 occupational health &amp;
            safety systems to deliver sustainable, long-lasting galvanized steel.
          </p>

          <div className="progress-list">
            {METRICS.map((metric) => (
              <ProgressBar
                label={metric.label}
                percent={metric.percent}
                key={metric.label}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
