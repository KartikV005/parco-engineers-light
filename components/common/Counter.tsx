"use client";

import { useEffect, useRef, useState } from "react";

import { useInView } from "@/hooks/useInView";

interface CounterProps {
  target: number;
  /** Renders thousands separators, matching `data-format="comma"`. */
  format?: "plain" | "comma";
}

const DURATION_MS = 1500;

function formatValue(value: number, format: CounterProps["format"]) {
  return format === "comma" ? value.toLocaleString("en-US") : String(value);
}

/**
 * Count-up animation triggered once the number scrolls into view — same
 * ease-out-cubic curve, 1.5s duration and 45% threshold as the original.
 *
 * The server-rendered markup already contains the final value so the number is
 * present without JavaScript and for crawlers.
 */
export function Counter({ target, format = "plain" }: CounterProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.45 });
  const [value, setValue] = useState(target);
  const frameRef = useRef<number>(undefined);

  useEffect(() => {
    // Until the number scrolls into view it keeps its final (server-rendered)
    // value, so it is correct without JavaScript and for crawlers.
    if (!inView) return;

    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [inView, target]);

  return (
    <span ref={ref} className="counter">
      {formatValue(value, format)}
    </span>
  );
}
