"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";

import { Counter } from "@/components/common/Counter";
import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  StarIcon,
} from "@/components/ui/icons";
import { Img } from "@/components/ui/Img";
import { CLIENT_TESTIMONIALS } from "@/lib/content";
import { SIZES } from "@/lib/image-sizes";
import { ROUTES } from "@/lib/navigation";

interface TestimonialsProps {
  extraBottomPadding?: boolean;
  mirrored?: boolean;
  viewAllHref: string;
}

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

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
  const slideCount = CLIENT_TESTIMONIALS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, slideCount]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    setIsPaused(false);
    if (startX === null) return;

    const endX = event.changedTouches[0]?.clientX ?? startX;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;

    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <Reveal delay={delay} className="testimonials-content">
      <div className="testimonials-header-compact">
        <Eyebrow>Client Feedback</Eyebrow>
        <h2 className="section-heading testimonials-heading-compact">
          Trusted Across 25+ Years of Delivery
        </h2>
        <p className="body-copy testimonials-lead-compact">
          <strong>PARCO Engineers</strong> is relied upon by EPC contractors, utilities,
          and industrial enterprises for consistent galvanized coating quality, ready stock
          availability, and dependable dispatch schedules.
        </p>
      </div>

      <div
        className="review-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Client Testimonials"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="review-carousel-viewport">
          <div
            className="review-carousel-track"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
              transition: prefersReducedMotion ? "none" : undefined,
            }}
          >
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <blockquote
                key={item.id}
                className="review-card review-slide"
                aria-hidden={idx !== activeIndex}
              >
                <div className="review-card-top">
                  <span className="review-quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>

                  {item.rating !== null ? (
                    <div
                      className="review-stars"
                      aria-label={`Rated ${item.rating} out of 5`}
                    >
                      {Array.from({ length: item.rating }, (_, starIdx) => (
                        <StarIcon key={starIdx} />
                      ))}
                    </div>
                  ) : (
                    <span className="review-pending-badge">
                      Client Verification Pending
                    </span>
                  )}
                </div>

                <p
                  className={`review-quote${
                    item.isPlaceholder ? " review-quote--placeholder" : ""
                  }`}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>

                <footer className="review-author-row">
                  <div className="review-avatar">
                    {item.avatar ? (
                      <Img
                        src={item.avatar}
                        alt={item.avatarAlt ?? item.name}
                        sizes="44px"
                      />
                    ) : (
                      <span className="review-avatar-initials" aria-hidden="true">
                        {item.initials}
                      </span>
                    )}
                  </div>
                  <div className="review-author">
                    <span className="review-author-name">{item.name}</span>
                    <span className="review-author-role">{item.role}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="review-controls">
          <div className="review-dots" role="tablist" aria-label="Choose a testimonial">
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show testimonial ${idx + 1} of ${slideCount}`}
                className={`review-dot${idx === activeIndex ? " is-active" : ""}`}
                onClick={() => goTo(idx)}
              />
            ))}
          </div>

          <div className="review-arrows">
            <button
              type="button"
              className="review-arrow-btn"
              aria-label="Previous testimonial"
              onClick={goPrev}
            >
              <ArrowLeftIcon width={16} height={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="review-arrow-btn"
              aria-label="Next testimonial"
              onClick={goNext}
            >
              <ArrowRightIcon width={16} height={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="testimonials-cta-wrap">
        <Link
          href={viewAllHref === "#footer" ? ROUTES.projects : viewAllHref}
          className="btn btn-primary btn-body"
        >
          <span>View Project References</span>
          <ArrowRightIcon width={15} height={15} aria-hidden="true" />
        </Link>
      </div>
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
