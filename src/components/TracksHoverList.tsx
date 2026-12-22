"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CurriculumCard } from "@/data/programs";

/**
 * Verbatim Seraia ExperiencesHoverList applied to all 10 DIVERTEK curriculum modules:
 * 70ms stagger entrance, 0.38 sibling dim, 0.16 spring-lerped 260x320 floating preview card with tilt.
 * Runs its rAF spring only while moving/settling to keep scrolling idle-free.
 */
export function TracksHoverList({ items }: { items: CurriculumCard[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const targetYRef = useRef<number>(180);
  const currentYRef = useRef<number>(180);
  const currentTiltRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const motionOkRef = useRef<boolean>(false);

  const scheduleTick = useCallback(() => {
    if (!motionOkRef.current || rafRef.current) return;
    const tick = () => {
      const dy = targetYRef.current - currentYRef.current;
      currentYRef.current += dy * 0.16;
      const targetTilt = Math.max(-2.6, Math.min(2.6, dy * 0.04));
      const dt = targetTilt - currentTiltRef.current;
      currentTiltRef.current += dt * 0.16;

      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(-50%, ${currentYRef.current.toFixed(1)}px, 0) translateY(-50%) rotate(${currentTiltRef.current.toFixed(2)}deg)`;
      }
      if (Math.abs(dy) < 0.12 && Math.abs(dt) < 0.02) {
        currentYRef.current = targetYRef.current;
        currentTiltRef.current = 0;
        if (floatRef.current) {
          floatRef.current.style.transform = `translate3d(-50%, ${currentYRef.current.toFixed(1)}px, 0) translateY(-50%) rotate(0deg)`;
        }
        rafRef.current = 0;
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    motionOkRef.current =
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      window.matchMedia("(pointer: fine)").matches;
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relY = e.clientY - rect.top;
    const minY = Math.min(165, rect.height / 2);
    const maxY = Math.max(minY, rect.height - 165);
    targetYRef.current = Math.max(minY, Math.min(maxY, relY));
    scheduleTick();
  };

  return (
    <div
      ref={listRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveIndex(null)}
      className={`relative border-t border-[var(--line)] ${
        inView ? "exp-list-ready" : ""
      } ${activeIndex !== null ? "exp-list-hovering" : ""}`}
    >
      {/* Floating Portrait Preview Card (260x320, scale 1.06 -> 1) */}
      <div
        ref={floatRef}
        className={`hidden lg:block pointer-events-none absolute left-[62%] top-0 z-20 w-[260px] h-[320px] rounded-[2px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform bg-[var(--stone)] ${
          activeIndex !== null ? "opacity-100" : "opacity-0"
        }`}
        style={{ transform: "translate3d(-50%, 180px, 0) translateY(-50%)" }}
        aria-hidden="true"
      >
        {items.map((item, idx) => (
          <div key={item.id}>
            <img
              src={item.imageLight}
              alt=""
              className={`dt-img-light exp-float-img ${activeIndex === idx ? "is-active" : ""}`}
            />
            <img
              src={item.image}
              alt=""
              className={`dt-img-dark exp-float-img ${activeIndex === idx ? "is-active" : ""}`}
            />
          </div>
        ))}
      </div>

      {items.map((item, idx) => {
        const isActive = activeIndex === idx;
        return (
          <Link
            key={item.id}
            href={`/programs#${item.programId}`}
            onMouseEnter={(e) => {
              setActiveIndex(idx);
              const listRect = listRef.current?.getBoundingClientRect();
              const rowRect = e.currentTarget.getBoundingClientRect();
              if (listRect) {
                const center = rowRect.top - listRect.top + rowRect.height / 2;
                const minY = Math.min(165, listRect.height / 2);
                const maxY = Math.max(minY, listRect.height - 165);
                targetYRef.current = Math.max(minY, Math.min(maxY, center));
                scheduleTick();
              }
            }}
            onFocus={(e) => {
              setActiveIndex(idx);
              const listRect = listRef.current?.getBoundingClientRect();
              const rowRect = e.currentTarget.getBoundingClientRect();
              if (listRect) {
                const center = rowRect.top - listRect.top + rowRect.height / 2;
                const minY = Math.min(165, listRect.height / 2);
                const maxY = Math.max(minY, listRect.height - 165);
                targetYRef.current = Math.max(minY, Math.min(maxY, center));
                scheduleTick();
              }
            }}
            style={{ transitionDelay: inView && activeIndex === null ? `${idx * 70}ms` : "0ms" }}
            className={`exp-row group relative z-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--line)] py-6 sm:py-7 px-2 -mx-2 hover:bg-[var(--subtle-tint)] focus-visible:bg-[var(--subtle-tint)] ${
              isActive ? "exp-row-active" : ""
            }`}
          >
            <span className="type-h3 text-[var(--ink)] inline-flex items-baseline gap-3 transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2.5 group-focus-visible:translate-x-2.5">
              <span>{item.title}</span>
              <span
                className="text-[18px] text-[var(--muted)] opacity-0 -translate-x-2 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 hidden sm:inline"
                aria-hidden="true"
              >
                →
              </span>
            </span>
            <span className="type-eyebrow shrink-0 transition-colors duration-300 group-hover:text-[var(--ink)]">
              {item.duration} · {item.labs}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
