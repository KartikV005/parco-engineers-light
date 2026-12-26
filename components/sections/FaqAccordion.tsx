"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/common/Reveal";
import type { FaqEntry } from "@/types";

interface FaqAccordionProps {
  items: FaqEntry[];
  /** Index that starts expanded (the original opened the first entry). */
  defaultOpenIndex?: number;
}

/**
 * Single-open accordion. Panel height is measured from the content so the
 * `max-height` transition animates to the exact rendered height, and is
 * re-measured on resize — same approach as the original `syncHeights()`.
 */
export function FaqAccordion({ items, defaultOpenIndex = 0 }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  const syncHeights = useCallback(() => {
    panelRefs.current.forEach((panel, index) => {
      if (!panel) return;
      panel.style.maxHeight = index === openIndex ? `${panel.scrollHeight}px` : "0px";
    });
  }, [openIndex]);

  useEffect(() => {
    syncHeights();
    window.addEventListener("resize", syncHeights);
    return () => window.removeEventListener("resize", syncHeights);
  }, [syncHeights]);

  return (
    <Reveal delay={100} className="faq-card chamfer-both-lg">
      {items.map((item, index) => {
        const isOpen = index === openIndex;

        return (
          <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
            <button
              className="faq-trigger"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true" />
            </button>
            <div
              className="faq-panel"
              ref={(node) => {
                panelRefs.current[index] = node;
              }}
            >
              <div className="faq-panel-inner">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </Reveal>
  );
}
