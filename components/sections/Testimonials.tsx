import Link from "next/link";

import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StarIcon } from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

interface TestimonialsProps {
  extraBottomPadding?: boolean;
  mirrored?: boolean;
  viewAllHref: string;
}

function Collage({ delay }: { delay?: number }) {
  return (
    <Reveal
      variant={delay === undefined ? "left" : "up"}
      delay={delay}
      className="testimonials-collage"
    >
      <div className="testi-photo-main chamfer-tl-lg">
        <Img
          src="/assets/parco/airport-infra.webp"
          alt="Engineers inspecting hot-dip galvanized airport structural steel"
          sizes={SIZES.collageTile}
        />
      </div>

      <div className="testi-right-stack">
        <div className="testi-rate-badge">
          <div className="testi-rate-number">
            <Counter target={1500} format="comma" />
            <span className="stat-accent">+</span>
          </div>
          <div className="testi-rate-label">Clients Served</div>
        </div>

        <div className="testi-photo-overlap chamfer-br-lg-frame">
          <div className="testi-photo-overlap-inner chamfer-br-md">
            <Img
              src="/assets/parco/team-parco.jpg"
              alt="PARCO Engineers factory and engineering operations team"
              sizes={SIZES.collageTile}
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Content({ delay, viewAllHref }: { delay?: number; viewAllHref: string }) {
  return (
    <Reveal delay={delay} className="testimonials-content">
      <Eyebrow>Client Feedback</Eyebrow>
      <h2 className="section-heading">Trusted Across 25+ Years of Delivery</h2>
      <p className="body-copy">
        <strong>PARCO Engineers</strong> is relied upon by EPC contractors, utilities,
        and industrial enterprises for consistent galvanized coating quality, ready stock
        availability, and dependable dispatch schedules.
      </p>
      <div>
        <Link
          href={viewAllHref === "#footer" ? ROUTES.projects : viewAllHref}
          className="btn btn-primary btn-body"
        >
          View Project References
        </Link>
      </div>

      <blockquote className="review-card chamfer-tl-sm">
        <div className="review-card-top">
          <div className="review-avatar chamfer-both-xs">
            <Img
              src="/assets/parco/prashant-parekh.jpg"
              alt="PARCO Engineers leadership commitment"
              sizes="60px"
            />
          </div>
          <div className="review-stars" aria-label="Rated 5 out of 5">
            {Array.from({ length: 5 }, (_, index) => (
              <StarIcon key={index} />
            ))}
          </div>
        </div>
        <p className="review-quote">
          &ldquo;PARCO Engineers (M) Pvt. Ltd. has supplied our galvanized steel
          requirements reliably for decades. Their timely deliveries, engineering
          support, and consistent hot-dip coating quality stand out on every
          project.&rdquo;
        </p>
        <footer className="review-author">
          <span className="review-author-role">Industrial &amp; Infrastructure Client</span>
          <span className="review-author-name">Verified Project Partner</span>
        </footer>
      </blockquote>
    </Reveal>
  );
}

export function Testimonials({
  extraBottomPadding = false,
  mirrored = false,
  viewAllHref,
}: TestimonialsProps) {
  const sectionClass = `testimonials-section${
    extraBottomPadding ? " services-testimonials" : ""
  }`;
  const gridClass = `container testimonials-grid${
    mirrored ? " testimonials-mirrored" : ""
  }`;

  return (
    <section className={sectionClass} id="testimonials">
      <div className={gridClass}>
        {mirrored ? (
          <>
            <Content viewAllHref={viewAllHref} />
            <Collage delay={120} />
          </>
        ) : (
          <>
            <Collage />
            <Content delay={120} viewAllHref={viewAllHref} />
          </>
        )}
      </div>
    </section>
  );
}
