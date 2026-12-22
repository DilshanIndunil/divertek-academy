"use client";

import React, { useRef } from "react";
import { BRAND, GRADUATE_GALLERY } from "@/data/site";
import { EditorialButton } from "./EditorialButton";
import {
  CampusCtaImageTrail,
  LineReveal,
  ParallaxPhoto,
  SplitHeading,
} from "./SeraiaMotion";

interface CampusCtaBannerProps {
  heading?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  primaryExternal?: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
}

const TRAIL_IMAGES = [
  ...GRADUATE_GALLERY.slice(0, 5).map((g) => g.src),
  "/images/generated/about-mission-clean.jpg",
  "/images/generated/programs-hero-clean.jpg",
];

/** Verbatim Seraia Section 16 Full-Bleed Closing CTA with Parallax + WAAPI Cursor Photo Trail */
export function CampusCtaBanner({
  heading = "Come and start your career.",
  body = "Join our bilingual Ottawa cohorts for practical labs, globally recognized certifications, and 1-on-1 career coaching.",
  primaryLabel = "Book a call today",
  primaryHref = BRAND.bookingUrl,
  primaryExternal = true,
  secondaryLabel = "Explore programs",
  secondaryHref = "/programs",
}: CampusCtaBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[540px] md:min-h-[640px] flex items-center justify-center overflow-hidden bg-[var(--night)]"
    >
      <ParallaxPhoto
        src="/images/divertek/cta-campus.jpg"
        alt="DIVERTEK Academy glass-walled cybersecurity lab overlooking Ottawa at dusk"
        className="absolute inset-0 h-full w-full"
        strength={34}
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,15,13,0.42) 0%, rgba(16,15,13,0.58) 60%, rgba(16,15,13,0.72) 100%)",
        }}
        aria-hidden="true"
      />
      <CampusCtaImageTrail containerRef={sectionRef} images={TRAIL_IMAGES} />

      <div className="container-editorial relative z-10 py-24 md:py-32 text-center">
        <div className="mx-auto max-w-[680px]">
          <SplitHeading text={heading} as="h2" className="type-h2 text-[var(--foam)]" />
          <LineReveal
            text={body}
            startDelay={70}
            lineStepMs={50}
            durationMs={550}
            className="type-lead mt-5 text-[var(--foam)]/90"
          />
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <EditorialButton
              href={primaryHref}
              external={primaryExternal}
              variant="light"
              className="w-full sm:w-auto"
            >
              {primaryLabel}
            </EditorialButton>
            {secondaryLabel && secondaryHref && (
              <EditorialButton
                href={secondaryHref}
                variant="glass"
                className="w-full sm:w-auto"
              >
                {secondaryLabel}
              </EditorialButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
