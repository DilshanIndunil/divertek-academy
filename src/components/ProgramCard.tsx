import React from "react";
import Link from "next/link";
import type { FullProgram } from "@/data/programs";

/** Verbatim Seraia RoomCard adapted for DIVERTEK Programs: dual-image hover crossfade 500ms */
export function ProgramCard({
  program,
  hoverImage,
  hoverImageLight,
  featuredTall = false,
}: {
  program: FullProgram;
  hoverImage: string;
  hoverImageLight: string;
  featuredTall?: boolean;
}) {
  return (
    <Link
      href={`/programs#${program.id}`}
      className="dual-photo-card group flex h-full flex-col"
    >
      <div
        className={`dual-photo w-full ${
          featuredTall
            ? "aspect-[4/5] lg:aspect-auto lg:flex-1 lg:min-h-[580px]"
            : "aspect-[4/3]"
        }`}
      >
        {/* Light-Mode Images */}
        <img
          src={program.heroImageLight}
          alt={program.title}
          className="dt-img-light dual-photo-primary object-top"
        />
        <img
          src={hoverImageLight}
          alt={`${program.shortTitle} hands-on lab`}
          className="dt-img-light dual-photo-secondary object-top"
        />
        {/* Dark-Mode Images */}
        <img
          src={program.heroImage}
          alt={program.title}
          className="dt-img-dark dual-photo-primary object-top"
        />
        <img
          src={hoverImage}
          alt={`${program.shortTitle} hands-on lab`}
          className="dt-img-dark dual-photo-secondary object-top"
        />
      </div>

      <div className="pt-4 flex items-baseline justify-between gap-4">
        <div className="min-w-0">
          <h3
            className={`${
              featuredTall ? "type-h3" : "type-h4"
            } text-[var(--ink)] inline-flex items-baseline gap-2 transition-opacity duration-300 group-hover:opacity-70`}
          >
            <span>{program.shortTitle}</span>
            <span
              className="text-[16px] text-[var(--muted)] opacity-0 -translate-x-1.5 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
              aria-hidden="true"
            >
              →
            </span>
          </h3>
          <p className="type-caption mt-1">
            {program.credential}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p
            className={`${
              featuredTall ? "text-[22px] sm:text-[26px]" : "text-[19px] sm:text-[21px]"
            } leading-none text-[var(--ink)] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5`}
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {program.code}
          </p>
          <p className="type-caption mt-1 whitespace-nowrap">
            {program.totalDuration === "4 progressive modules"
              ? "83 labs"
              : program.totalDuration?.replace("4 modules × ", "") || "In-class"}
          </p>
        </div>
      </div>
    </Link>
  );
}
