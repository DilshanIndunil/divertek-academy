"use client";

import { useRef, useState } from "react";
import { FULL_PROGRAMS } from "@/data/programs";
import { BRAND } from "@/data/site";
import { EditorialButton } from "./EditorialButton";
import { Reveal } from "./SeraiaMotion";

export function ProgramsExplorer() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const topRef = useRef<HTMLDivElement>(null);

  const visiblePrograms =
    selectedId === "all"
      ? FULL_PROGRAMS
      : FULL_PROGRAMS.filter((p) => p.id === selectedId);

  const selectProgram = (id: string) => {
    setSelectedId(id);
    if (!topRef.current) return;
    const targetY = Math.max(
      0,
      Math.round(topRef.current.getBoundingClientRect().top + window.scrollY - 24)
    );
    if (window.scrollY > targetY + 120) {
      if (window.__divertekScroll) {
        window.__divertekScroll.scrollTo(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  return (
    <div ref={topRef} className="bg-[var(--paper)]">
      {/* Hairline Sticky Filter Bar (glides in lockstep with navbar hide/show) */}
      <div className="programs-sticky-bar sticky z-30 border-y border-[var(--line)] bg-[var(--nav-glass)] backdrop-blur-[18px] py-3">
        <div className="container-editorial no-scrollbar flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            aria-pressed={selectedId === "all"}
            onClick={() => selectProgram("all")}
            className={`shrink-0 min-h-[42px] px-4 py-2 text-[14px] font-medium border rounded-[2px] transition-colors duration-300 cursor-pointer ${
              selectedId === "all"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--inverse)]"
                : "border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--ink)]"
            }`}
          >
            All programs (04)
          </button>
          {FULL_PROGRAMS.map((p) => {
            const active = selectedId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectProgram(p.id)}
                className={`shrink-0 min-h-[42px] px-4 py-2 text-[14px] font-medium border rounded-[2px] transition-colors duration-300 cursor-pointer ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--inverse)]"
                    : "border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {p.code} · {p.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Program Tracks */}
      <div className="container-editorial py-16 md:py-24 space-y-24 md:space-y-32">
        {visiblePrograms.map((program) => (
          <section key={program.id} id={program.id} className="scroll-mt-40">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-t border-[var(--line-strong)] pt-12 mb-14">
                <div className="lg:col-span-7">
                  <p className="type-eyebrow text-[var(--accent)] mb-3">
                    Program {program.code} · {program.modality || "In-class"}
                  </p>
                  <h2 className="type-h2 text-[var(--ink)] mb-5">{program.title}</h2>
                  <p className="type-lead max-w-[620px] text-[var(--body)] mb-7">
                    {program.summary}
                  </p>

                  <dl className="border-t border-[var(--line)] max-w-[560px] mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-3 text-[15px]">
                      <dt className="text-[var(--muted)]">Credential</dt>
                      <dd className="text-[var(--ink)] font-medium sm:text-right">
                        {program.credential}
                      </dd>
                    </div>
                    {program.totalDuration && (
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-3 text-[15px]">
                        <dt className="text-[var(--muted)]">Duration</dt>
                        <dd className="text-[var(--ink)] font-medium">{program.totalDuration}</dd>
                      </div>
                    )}
                    {program.totalHours && (
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-3 text-[15px]">
                        <dt className="text-[var(--muted)]">Practical Training</dt>
                        <dd className="text-[var(--ink)] font-medium">{program.totalHours}</dd>
                      </div>
                    )}
                    {program.practicum && (
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-3 text-[15px]">
                        <dt className="text-[var(--muted)]">Practicum</dt>
                        <dd className="text-[var(--ink)] font-medium">{program.practicum}</dd>
                      </div>
                    )}
                  </dl>

                  <EditorialButton href={BRAND.bookingUrl} external variant="primary">
                    Start your program today
                  </EditorialButton>
                </div>

                <div className="lg:col-span-5">
                  <div className="card-photo-frame aspect-[4/3] w-full">
                    <img
                      src={program.heroImageLight}
                      alt={program.title}
                      className="dt-img-light card-photo-media object-top"
                    />
                    <img
                      src={program.heroImage}
                      alt={program.title}
                      className="dt-img-dark card-photo-media object-top"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Skills Mastered & Start Dates (IT Support) */}
            {program.skillsMastered && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 bg-[var(--stone)] p-8 md:p-10">
                <div className="lg:col-span-8">
                  <p className="type-eyebrow mb-5">Skills you’ll master</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {program.skillsMastered.map((skill, idx) => (
                      <div key={skill.title} className="benefit-cell">
                        <p className="type-caption text-[var(--accent)] mb-1">0{idx + 1}</p>
                        <h4 className="type-h4 text-[var(--ink)] mb-1.5">{skill.title}</h4>
                        <p className="type-small text-[var(--body)]">{skill.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
                {program.startDates && (
                  <div className="lg:col-span-4">
                    <p className="type-eyebrow mb-5">Upcoming cohort dates</p>
                    <dl className="border-t border-[var(--line-strong)]">
                      {program.startDates.map((d) => (
                        <div
                          key={d}
                          className="flex items-center justify-between border-b border-[var(--line-strong)] py-3.5 text-[15px]"
                        >
                          <dt className="text-[var(--ink)] font-medium">{d}</dt>
                          <dd className="type-caption">Cohort</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            )}

            {/* Module Cards Grid */}
            <div
              className={`grid gap-8 lg:gap-10 ${
                program.modules.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
              }`}
            >
              {program.modules.map((mod, idx) => (
                <Reveal key={mod.id} delay={idx * 65}>
                  <article className="group border border-[var(--line)] bg-[var(--white)] h-full flex flex-col transition-colors duration-350 hover:border-[var(--ink)]">
                    <div
                      className={`card-photo-frame w-full ${
                        program.modules.length === 1 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/9]"
                      }`}
                    >
                      <img
                        src={mod.imageLight}
                        alt={mod.title}
                        className="dt-img-light card-photo-media"
                      />
                      <img
                        src={mod.image}
                        alt={mod.title}
                        className="dt-img-dark card-photo-media"
                      />
                    </div>
                    <div className="p-7 md:p-8 flex flex-col flex-1 justify-between">
                      <div>
                        <p className="type-caption mb-2">
                          {mod.duration} · {mod.labs} · {mod.deliveryFormat}
                        </p>
                        <h3 className="type-h3 text-[var(--ink)] mb-3">{mod.title}</h3>
                        <p className="type-small text-[var(--body)] mb-6">{mod.description}</p>

                        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6 text-[14px] text-[var(--ink)]">
                          {mod.topics.map((topic) => (
                            <span key={topic} className="inline-flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-[var(--line)] pt-5 space-y-2 type-small">
                        <p>
                          <strong className="text-[var(--ink)] font-medium">Career outcome:</strong>{" "}
                          {mod.careerOutcome}
                        </p>
                        <p>
                          <strong className="text-[var(--ink)] font-medium">Certification:</strong>{" "}
                          {mod.certification}
                        </p>
                        <p>
                          <strong className="text-[var(--ink)] font-medium">Prerequisites:</strong>{" "}
                          {mod.prerequisites}
                        </p>
                        <p>
                          <strong className="text-[var(--ink)] font-medium">Start dates:</strong>{" "}
                          {mod.startDate}
                        </p>
                        <div className="pt-5">
                          <EditorialButton href={BRAND.bookingUrl} external variant="ghost">
                            Enroll in track
                          </EditorialButton>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
