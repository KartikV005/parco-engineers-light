"use client";

import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  /** Milliseconds to wait after intersection before flipping to `true`. */
  delay?: number;
}

/**
 * Fires once when the element first scrolls into view, then stops observing —
 * the same one-shot behaviour as the original IntersectionObserver helpers in
 * `js/main.js`. Falls back to immediately visible where the API is missing.
 */
export function useInView<T extends HTMLElement>({
  threshold = 0.14,
  rootMargin = "0px",
  delay = 0,
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (delay > 0) {
            timeoutId = setTimeout(() => setInView(true), delay);
          } else {
            setInView(true);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [threshold, rootMargin, delay]);

  return { ref, inView };
}
