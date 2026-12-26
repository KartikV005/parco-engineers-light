"use client";

import { useEffect, useState } from "react";

const SLIDES = [
  "/assets/parco/about-facility.jpg",
  "/assets/parco/airport-infra.webp",
  "/assets/parco/galvanization-process.jpg",
] as const;

const SLIDE_INTERVAL_MS = 5200;

/**
 * Cross-fading hero background. The slides stay CSS background images so the
 * Ken Burns scale transition and cover positioning are reproduced identically.
 */
export function HeroSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((index) => (index + 1) % SLIDES.length),
      SLIDE_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="hero-slideshow"
      aria-label="PARCO Engineers Galvanizing & Structural Steel Facility Showcase"
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide}
          className={`hero-slide${index === current ? " is-active" : ""}`}
          style={{ backgroundImage: `url('${slide}')` }}
        />
      ))}
    </div>
  );
}
