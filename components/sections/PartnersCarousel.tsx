"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/common/Reveal";
import { Img } from "@/components/ui/Img";
import { PARTNER_LOGOS } from "@/lib/content";

const SLIDE_INTERVAL_MS = 2800;
const TRANSITION = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
const TRANSITION_MS = 680;

function visibleCount(width: number) {
  if (width <= 640) return 2;
  if (width <= 1080) return 3;
  return 5;
}

export function PartnersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);
  const resetRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [paused, setPaused] = useState(false);

  const applyTransform = useCallback((animated: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    const step = 100 / visibleCount(window.innerWidth);
    track.style.transition = animated ? TRANSITION : "none";
    track.style.transform = `translateX(-${indexRef.current * step}%)`;
  }, []);

  const advance = useCallback(() => {
    indexRef.current += 1;
    applyTransform(true);

    if (indexRef.current >= PARTNER_LOGOS.length) {
      resetRef.current = setTimeout(() => {
        indexRef.current = 0;
        applyTransform(false);
      }, TRANSITION_MS);
    }
  }, [applyTransform]);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(advance, SLIDE_INTERVAL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (resetRef.current) clearTimeout(resetRef.current);
    };
  }, [paused, advance]);

  useEffect(() => {
    const onResize = () => applyTransform(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [applyTransform]);

  const slides = [
    ...PARTNER_LOGOS.map((logo) => ({ logo, duplicate: false })),
    ...PARTNER_LOGOS.map((logo) => ({ logo, duplicate: true })),
  ];

  return (
    <section className="partners-section" aria-label="Our Clients">
      <div className="container">
        <Reveal as="p" className="partners-caption">
          Trusted by leading power, infrastructure, and industrial enterprises across India.
        </Reveal>

        <div
          className="partners-carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="partners-track" ref={trackRef}>
            {slides.map(({ logo, duplicate }, index) => (
              <div
                className="partner-slide"
                key={`${logo.name}-${index}`}
                aria-hidden={duplicate || undefined}
              >
                <Img
                  className="logo-gray"
                  src={logo.grayscale}
                  alt={duplicate ? "" : logo.name}
                />
                <Img className="logo-color" src={logo.color} alt="" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
