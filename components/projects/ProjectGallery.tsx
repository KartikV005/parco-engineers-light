"use client";

import { useEffect, useState } from "react";

import { Reveal } from "@/components/common/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Img } from "@/components/ui/Img";
import { SIZES } from "@/lib/image-sizes";
import type { ProjectGalleryImage } from "@/types";

interface ProjectGalleryProps {
  images: ProjectGalleryImage[];
  projectTitle: string;
}

export function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  if (images.length === 0) return null;

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <section className="inner-section">
      <div className="container">
        <Reveal className="section-header-center">
          <Eyebrow centered>Project Photography</Eyebrow>
          <h2 className="section-heading">Project Gallery</h2>
          <p className="section-subtitle">
            Verified project visuals for {projectTitle}. Select any photograph to expand.
          </p>
        </Reveal>

        <div
          className={`project-gallery-grid${images.length === 2 ? " project-gallery-grid--2" : ""}`}
        >
          {images.map((item, idx) => (
            <Reveal
              key={item.src}
              delay={idx * 80}
              className="project-gallery-card chamfer-both-lg"
            >
              <button
                type="button"
                className="project-gallery-trigger"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${item.alt}`}
              >
                <div className="project-gallery-media">
                  <Img src={item.src} alt={item.alt} sizes={SIZES.half} />
                </div>
                {item.caption && (
                  <p className="project-gallery-caption">{item.caption}</p>
                )}
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeImage && (
        <div
          className="project-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="project-lightbox-dialog chamfer-both-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="project-lightbox-close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
            <div className="project-lightbox-media">
              <Img src={activeImage.src} alt={activeImage.alt} sizes="90vw" />
            </div>
            {activeImage.caption && (
              <p className="project-lightbox-caption">{activeImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
