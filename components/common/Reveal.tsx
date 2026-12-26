"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";

import { useInView } from "@/hooks/useInView";
import type { RevealVariant } from "@/types";

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  as?: ElementType;
  className?: string;
  id?: string;
  style?: CSSProperties;
  "aria-label"?: string;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: "reveal-up",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
};

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  as: Tag = "div",
  className,
  ...rest
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -24px 0px",
    delay,
  });

  const classes = [
    VARIANT_CLASS[variant],
    inView ? "is-visible" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
