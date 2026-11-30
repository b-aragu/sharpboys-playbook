"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/types";

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([0]));

  if (!items || items.length === 0) return null;

  const allOpen = openIndices.size === items.length;

  const toggleAll = () => {
    if (allOpen) {
      setOpenIndices(new Set());
    } else {
      setOpenIndices(new Set(items.map((_, idx) => idx)));
    }
  };

  const handleToggle = (idx: number, isOpen: boolean) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (isOpen) {
        next.add(idx);
      } else {
        next.delete(idx);
      }
      return next;
    });
  };

  return (
    <section
      className="mt-14 pt-8 section-rule"
      aria-labelledby="faq-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
        <h2
          id="faq-heading"
          className="font-sans text-small font-medium uppercase tracking-[0.06em] text-tea m-0"
        >
          Common questions
        </h2>
        {items.length > 1 && (
          <button
            type="button"
            onClick={toggleAll}
            className="faq-toggle-all no-print"
            aria-expanded={allOpen}
          >
            {allOpen ? "Fold all" : "Expand all"}
          </button>
        )}
      </div>

      <div className="faq-list border-t border-line">
        {items.map((item, idx) => {
          const isOpen = openIndices.has(idx);
          const num = String(idx + 1).padStart(2, "0");

          return (
            <details
              key={item.question}
              id={`faq-${idx + 1}`}
              className="faq-item"
              open={isOpen}
              onToggle={(e) =>
                handleToggle(idx, (e.currentTarget as HTMLDetailsElement).open)
              }
            >
              <summary className="faq-summary">
                <span className="faq-summary-main">
                  <span aria-hidden="true" className="faq-num">
                    {num}
                  </span>
                  <h3 className="faq-question">{item.question}</h3>
                </span>
                <span aria-hidden="true" className="faq-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <line x1="2" y1="7" x2="12" y2="7" />
                    <line
                      x1="7"
                      y1="2"
                      x2="7"
                      y2="12"
                      className="faq-icon-vertical"
                    />
                  </svg>
                </span>
              </summary>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
