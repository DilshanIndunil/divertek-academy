"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/site";

/** Verbatim Seraia FaqAccordion (380ms cubic-bezier(0.22, 1, 0.36, 1)) */
export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-[var(--line)]">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id} className="border-b border-[var(--line)]">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-[calc(100%+20px)] -mx-2.5 min-h-[58px] items-center justify-between gap-6 py-5 px-2.5 text-left transition-colors duration-300 hover:bg-[var(--subtle-tint)] cursor-pointer"
            >
              <span
                className="type-h4 !text-[21px] sm:!text-[24px] text-[var(--ink)] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:opacity-75"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {item.question}
              </span>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center text-[var(--ink)] transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "rotate-45" : "rotate-0 group-hover:scale-110"
                }`}
                aria-hidden="true"
              >
                <Plus className="h-5 w-5" strokeWidth={1.5} />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="type-body pb-6 pr-8 text-[var(--body)]">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
