"use client";

import { useInView } from "@/hooks/useInView";

interface ProgressBarProps {
  label: string;
  /** Whole-number percentage, 0–100. */
  percent: number;
}

/** Chamfered sustainability meter that fills once scrolled into view. */
export function ProgressBar({ label, percent }: ProgressBarProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });

  return (
    <div className="progress-item">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className="progress-pct">{percent}%</span>
      </div>
      <div
        className="progress-track chamfer-bar"
        ref={ref}
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-fill chamfer-bar"
          style={{ width: inView ? `${percent}%` : 0 }}
        />
      </div>
    </div>
  );
}
