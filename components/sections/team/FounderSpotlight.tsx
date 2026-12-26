import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";

export function FounderSpotlight() {
  return (
    <section className="founder-section" id="founder">
      <div className="founder-backdrop dot-grid-bg" aria-hidden="true" />
      <div className="container founder-grid">
        <div className="founder-left">
          <Reveal variant="left" className="founder-header">
            <Eyebrow light>Leadership</Eyebrow>
            <h2 className="section-heading section-heading-light">
              Committed to Making India Corrosion-Free
            </h2>
            <p className="body-copy body-copy-light">
              At <strong>PARCO Engineers</strong>, engineering precision,
              dependable inventory, and enduring client trust guide every dispatch.
            </p>
          </Reveal>

          <Reveal
            as="blockquote"
            delay={120}
            className="founder-quote-card chamfer-tl-md"
          >
            <p>
              &ldquo;Our commitment goes beyond delivering galvanized steel — we
              aim to build long-term trust, confidence, and infrastructure
              durability in every project we support.&rdquo;
            </p>
          </Reveal>

          <Reveal delay={180} className="founder-signoff">
            <div className="founder-name">Prashant Parekh</div>
            <div className="founder-role">
              Director &amp; CEO &mdash; PARCO Engineers (Mumbai) Pvt. Ltd.
            </div>
          </Reveal>
        </div>

        <Reveal delay={140} className="founder-right">
          <div className="founder-video-card chamfer-both-lg">
            <Img
              src="/assets/parco/prashant-parekh.jpg"
              alt="Prashant Parekh, Director and CEO of PARCO Engineers"
              sizes={SIZES.half}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
