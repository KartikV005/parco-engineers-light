"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { PlayIcon } from "@/components/ui/icons";
import { SITE } from "@/lib/content";

interface VideoModalContextValue {
  open: (title: string) => void;
}

const VideoModalContext = createContext<VideoModalContextValue | null>(null);

/**
 * Provides the shared testimonial/founder video lightbox. The play button can
 * sit anywhere inside the provider (originally `#openVideoBtn`) while the
 * dialog renders once after the children, as in the original markup.
 *
 * Wrap only the pages that actually contain a video — the original pages
 * without one (careers, contact, 404) shipped no `#videoModal` element either.
 */
export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string | null>(null);
  const isOpen = title !== null;

  const open = useCallback((nextTitle: string) => setTitle(nextTitle), []);
  const close = useCallback(() => setTitle(null), []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <VideoModalContext.Provider value={value}>
      {children}

      <div
        className={`video-modal${isOpen ? " is-open" : ""}`}
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal="true"
        aria-label={title ?? "Video"}
      >
        <div className="video-modal-backdrop" onClick={close} />
        <div className="video-modal-content">
          <button
            className="video-modal-close"
            type="button"
            aria-label="Close Video"
            onClick={close}
          >
            &times;
          </button>
          <div className="video-aspect">
            {/* Mounted only while open so playback stops on close. */}
            {isOpen && (
              <iframe
                title={title}
                src={SITE.testimonialVideoUrl}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>
      </div>
    </VideoModalContext.Provider>
  );
}

interface VideoPlayButtonProps {
  /** Used for both the button's accessible name and the dialog/iframe title. */
  label: string;
  videoTitle: string;
}

/** Pulsing round play button overlaid on the video thumbnails. */
export function VideoPlayButton({ label, videoTitle }: VideoPlayButtonProps) {
  const context = useContext(VideoModalContext);

  if (!context) {
    throw new Error("VideoPlayButton must be rendered inside a VideoModalProvider");
  }

  return (
    <button
      className="video-play-btn"
      type="button"
      aria-label={label}
      onClick={() => context.open(videoTitle)}
    >
      <PlayIcon />
    </button>
  );
}
