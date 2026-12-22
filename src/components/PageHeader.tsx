import React from "react";
import Link from "next/link";
import { LineReveal, SplitHeading } from "./SeraiaMotion";

interface PageHeaderProps {
  title: string;
  lead?: string;
  eyebrow?: string;
  backHref?: string;
  backLabel?: string;
  meta?: string;
}

export function PageHeader({
  title,
  lead,
  eyebrow,
  backHref,
  backLabel,
  meta,
}: PageHeaderProps) {
  return (
    <section className="bg-[var(--paper)] pt-32 pb-12 md:pt-44 md:pb-16">
      <div className="container-editorial">
        <div className="max-w-[820px]">
          {backHref && backLabel && (
            <Link
              href={backHref}
              className="group inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium text-[var(--muted)] hover:text-[var(--ink)] transition-colors mb-5"
            >
              <span
                className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1"
                aria-hidden="true"
              >
                ←
              </span>
              <span>{backLabel}</span>
            </Link>
          )}
          {eyebrow && (
            <LineReveal
              text={eyebrow}
              immediate
              startDelay={30}
              lineStepMs={50}
              durationMs={500}
              className="type-eyebrow mb-3"
            />
          )}
          <SplitHeading
            text={title}
            as="h1"
            className="type-h1"
            immediate
            baseDelay={45}
            wordStepMs={65}
          />
          {lead && (
            <LineReveal
              text={lead}
              immediate
              startDelay={140}
              lineStepMs={160}
              durationMs={620}
              className="type-lead mt-5 max-w-[660px] text-[var(--body)]"
            />
          )}
          {meta && <p className="type-caption mt-4">{meta}</p>}
        </div>
      </div>
    </section>
  );
}
