"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

declare global {
  interface Window {
    __divertekScroll?: {
      stop: () => void;
      scrollTo: (y: number, immediate?: boolean) => void;
    };
  }
}

function hasScrollableParent(target: EventTarget | null): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = getComputedStyle(el);
    if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

/** Verbatim Seraia Smooth Scroll engine (lerp 0.07, wheelMultiplier 0.8) */
export function SmoothScrollEngine() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const LERP = 0.07;
    const WHEEL_MULTIPLIER = 0.8;

    let target = window.scrollY;
    let current = window.scrollY;
    let rafId = 0;
    let animating = false;
    let lastTime = 0;
    let lastSet = -1;
    let path = window.location.pathname;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      animating = false;
      lastSet = -1;
      path = window.location.pathname;
      target = current = window.scrollY;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(0, now - lastTime));
      lastTime = now;

      if (
        window.location.pathname !== path ||
        (lastSet >= 0 && Math.abs(window.scrollY - lastSet) > 2)
      ) {
        stop();
        return;
      }

      const factor = 1 - Math.pow(1 - LERP, dt / 16.67);
      const diff = target - current;
      animating = true;

      if (Math.abs(diff) < 0.4) {
        current = target;
        window.scrollTo(0, current);
        lastSet = -1;
        rafId = 0;
        requestAnimationFrame(() => {
          animating = false;
        });
        return;
      }

      current += diff * factor;
      window.scrollTo(0, current);
      lastSet = window.scrollY;
      rafId = requestAnimationFrame(tick);
    };

    const scrollTo = (y: number, immediate = false) => {
      const clamped = Math.min(maxScroll(), Math.max(0, y));
      if (immediate) {
        stop();
        window.scrollTo(0, clamped);
        target = current = window.scrollY;
        return;
      }
      if (!animating) current = window.scrollY;
      path = window.location.pathname;
      target = clamped;
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || hasScrollableParent(e.target)) return;
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 100 / 3;
      else if (e.deltaMode === 2) dy *= window.innerHeight;

      e.preventDefault();
      if (window.location.pathname !== path) stop();
      if (!animating) current = target = window.scrollY;
      target = Math.min(maxScroll(), Math.max(0, target + dy * WHEEL_MULTIPLIER));
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!anchor || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      let url: URL;
      try {
        url = new URL(anchor.getAttribute("href") || "", window.location.href);
      } catch {
        return;
      }
      if (url.origin === window.location.origin && url.pathname !== window.location.pathname) {
        stop();
        return;
      }
      if (!url.hash || url.pathname !== window.location.pathname || url.origin !== window.location.origin) {
        return;
      }
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (el) {
        e.preventDefault();
        e.stopPropagation();
        scrollTo(el.getBoundingClientRect().top + window.scrollY);
        try {
          window.history.pushState(null, "", url.hash);
        } catch {}
      }
    };

    const onScroll = () => {
      if (!animating) {
        target = current = window.scrollY;
      }
    };

    const onTouchStart = () => {
      if (rafId) stop();
    };

    window.__divertekScroll = { stop, scrollTo };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("click", onClick, true);

    return () => {
      stop();
      delete window.__divertekScroll;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}

/** Global fine-pointer subtle magnetic pull on content .btn-editorial (excludes header CTA) */
export function GlobalMotionEngine() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let activeEl: HTMLElement | null = null;

    const reset = () => {
      if (activeEl) {
        activeEl.style.translate = "0px 0px";
        activeEl = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".btn-editorial");
      if (!target || target.closest("header")) {
        reset();
        return;
      }
      if (activeEl && activeEl !== target) {
        activeEl.style.translate = "0px 0px";
      }
      activeEl = target;
      const rect = target.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const tx = Math.max(-7, Math.min(7, dx * 0.16));
      const ty = Math.max(-5, Math.min(5, dy * 0.24));
      target.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("pointerleave", reset, { passive: true });

    return () => {
      reset();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("pointerleave", reset);
    };
  }, []);

  return null;
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      if (!barRef.current) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}

export function HeroScrollStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      const h = el.offsetHeight || window.innerHeight;
      const hp = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
      el.style.setProperty("--hp", hp.toFixed(3));
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}

export function ParallaxPhoto({
  src,
  srcDark,
  alt,
  className = "",
  imgClassName = "",
  strength = 36,
}: {
  src: string;
  srcDark?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgLightRef = useRef<HTMLImageElement>(null);
  const imgDarkRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    let rafId = 0;
    const update = () => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const centerRatio =
        (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      const y = clamped * -strength;
      const tf = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.12)`;
      if (imgLightRef.current) imgLightRef.current.style.transform = tf;
      if (imgDarkRef.current) imgDarkRef.current.style.transform = tf;
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [strength]);

  return (
    <div ref={wrapRef} className={`overflow-hidden bg-[var(--stone)] ${className}`}>
      {srcDark && srcDark !== src ? (
        <>
          <img
            ref={imgLightRef}
            src={src}
            alt={alt}
            className={`dt-img-light h-full w-full object-cover will-change-transform ${imgClassName}`}
          />
          <img
            ref={imgDarkRef}
            src={srcDark}
            alt={alt}
            className={`dt-img-dark h-full w-full object-cover will-change-transform ${imgClassName}`}
          />
        </>
      ) : (
        <img
          ref={imgLightRef}
          src={src}
          alt={alt}
          className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
        />
      )}
    </div>
  );
}

export function ParallaxOffset({
  children,
  className = "",
  distance = 28,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const ratio = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
      const clamped = Math.max(-1, Math.min(1, ratio));
      el.style.transform = `translate3d(0, ${(clamped * distance).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [distance]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Verbatim Seraia Section 5 Story Scroll Panel (viewport-locked curtain wipe, theme-aware images) */
export function StickyPillarPanel({
  image,
  imageDark,
  alt,
  children,
}: {
  image: string;
  imageDark?: string;
  alt: string;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const bgLightRef = useRef<HTMLImageElement>(null);
  const bgDarkRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      const rect = panel.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -100 || rect.top > vh + 100) return;

      if (textRef.current) {
        textRef.current.style.transform = `translate3d(0, ${(-rect.top).toFixed(1)}px, 0)`;
      }
      const travel = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const scale = 1.08 - travel * 0.07;
      if (bgLightRef.current) {
        bgLightRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }
      if (bgDarkRef.current) {
        bgDarkRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={panelRef}
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[var(--stone)]"
      style={{ contain: "paint" }}
    >
      {imageDark && imageDark !== image ? (
        <>
          <img
            ref={bgLightRef}
            src={image}
            alt={alt}
            className="dt-img-light absolute inset-0 z-0 h-full w-full object-cover will-change-transform"
          />
          <img
            ref={bgDarkRef}
            src={imageDark}
            alt={alt}
            className="dt-img-dark absolute inset-0 z-0 h-full w-full object-cover will-change-transform"
          />
        </>
      ) : (
        <img
          ref={bgLightRef}
          src={image}
          alt={alt}
          className="absolute inset-0 z-0 h-full w-full object-cover will-change-transform"
        />
      )}
      <div
        className="panel-editorial-scrim absolute inset-0 z-[1] pointer-events-none"
        aria-hidden="true"
      />
      <div
        ref={textRef}
        className="absolute inset-x-0 top-0 z-10 h-[100svh] flex items-center justify-center will-change-transform"
      >
        <div className="container-editorial text-center">{children}</div>
      </div>
    </div>
  );
}

/** Verbatim Seraia Section 7 Character-by-Character Scroll-Scrubbed Quote (Zero-Rerender DOM Scrub) */
export function ScrollScrubQuote({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prevCountRef = useRef<number>(-1);
  const words = text.split(" ");
  const totalChars = words.reduce((acc, w) => acc + Array.from(w).length, 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const applyCount = (nextCount: number) => {
      const clamped = Math.max(0, Math.min(totalChars, nextCount));
      const prev = prevCountRef.current;
      if (clamped === prev) return;
      const start = prev === -1 ? 0 : Math.min(prev, clamped);
      const end = prev === -1 ? totalChars : Math.max(prev, clamped);
      for (let i = start; i < end; i++) {
        const span = charRefs.current[i];
        if (!span) continue;
        const lit = i < clamped;
        span.style.color = lit ? "var(--ink)" : "var(--line-strong)";
        span.dataset.lit = lit ? "true" : "false";
      }
      prevCountRef.current = clamped;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyCount(totalChars);
      return;
    }

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.min(
        1,
        Math.max(0, (0.9 * vh - rect.top) / Math.max(1, 0.55 * vh + rect.height))
      );
      applyCount(Math.round(p * totalChars));
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalChars]);

  let runningIndex = 0;

  return (
    <p ref={ref} className={className} style={{ textWrap: "balance" }}>
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        return (
          <React.Fragment key={`${word}-${wIdx}`}>
            <span className="inline-block whitespace-pre">
              {chars.map((ch, cIdx) => {
                const idx = runningIndex++;
                return (
                  <span
                    key={`${wIdx}-${cIdx}`}
                    ref={(node) => {
                      charRefs.current[idx] = node;
                    }}
                    className="scroll-scrub-char"
                    data-lit="false"
                    style={{
                      color: "var(--line-strong)",
                      transition: "color 0.35s ease",
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </p>
  );
}

/** Verbatim Seraia Line-by-Line Reveal */
export function LineReveal({
  text,
  as: Tag = "p",
  className = "",
  immediate = false,
  startDelay = 70,
  lineStepMs = 50,
  durationMs = 550,
}: {
  text: string;
  as?: "p" | "span" | "div";
  className?: string;
  immediate?: boolean;
  startDelay?: number;
  lineStepMs?: number;
  durationMs?: number;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [lineIndices, setLineIndices] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  const words = text.split(" ");

  const measureLines = () => {
    const tops: number[] = [];
    const mapped: number[] = [];
    for (let i = 0; i < words.length; i++) {
      const node = wordRefs.current[i];
      if (!node) {
        mapped.push(0);
        continue;
      }
      const top = Math.round(node.offsetTop);
      let lineIdx = tops.findIndex((t) => Math.abs(t - top) <= 4);
      if (lineIdx === -1) {
        tops.push(top);
        lineIdx = tops.length - 1;
      }
      mapped.push(lineIdx);
    }
    setLineIndices(mapped);
  };

  useLayoutEffect(() => {
    measureLines();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measureLines).catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  useEffect(() => {
    if (immediate) {
      let cancelled = false;
      let id1 = 0;
      let id2 = 0;

      const trigger = () => {
        if (cancelled) return;
        measureLines();
        id1 = requestAnimationFrame(() => {
          id2 = requestAnimationFrame(() => {
            if (!cancelled) setReady(true);
          });
        });
      };

      const fontWait = document.fonts?.ready
        ? Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => setTimeout(resolve, 180)),
          ])
        : Promise.resolve();

      fontWait.then(trigger).catch(trigger);

      return () => {
        cancelled = true;
        cancelAnimationFrame(id1);
        cancelAnimationFrame(id2);
      };
    }

    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          measureLines();
          requestAnimationFrame(() => setReady(true));
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [immediate, text]);

  const totalLines = lineIndices.length > 0 ? Math.max(...lineIndices) + 1 : 1;
  const effectiveStep =
    totalLines > 2 && lineStepMs > 300
      ? Math.round(lineStepMs / (totalLines - 1))
      : lineStepMs;

  return (
    <Tag
      ref={containerRef as never}
      className={`${ready ? "line-ready" : ""} ${className}`}
    >
      {words.map((word, idx) => {
        const lineIdx = lineIndices[idx] ?? 0;
        const delay = startDelay + lineIdx * effectiveStep;
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className="line-token"
              style={{
                transitionDuration: `${durationMs}ms`,
                transitionDelay: `${delay}ms`,
              }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

/** Verbatim Seraia Giant Footer Wordmark Letter-by-Letter */
export function FooterWordmarkReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setReady(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const letters = Array.from(text);

  return (
    <span
      ref={ref}
      className={`inline-block ${ready ? "footer-wordmark-ready" : ""} ${className}`}
      aria-label={text}
    >
      {letters.map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          className="footer-letter"
          style={{ transitionDelay: `${45 + idx * 50}ms` }}
          aria-hidden="true"
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

/** Verbatim Seraia Hero Display Title (50ms / 200ms / 300ms pause / 500ms..950ms, 900ms, blur 8px) */
export function HeroDisplayTitle({
  line1Pre,
  line1Italic,
  line1Post,
  line2,
  className = "",
}: {
  line1Pre: string;
  line1Italic: string;
  line1Post: string;
  line2: string;
  className?: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let id1 = 0;
    let id2 = 0;
    id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, []);

  const line1PostWords = line1Post.trim() ? line1Post.trim().split(" ") : [];
  const line2Words = line2.trim().split(" ");

  const preDelay = 50;
  const italicDelay = 200;
  let nextDelay = 500;
  const step = 150;

  return (
    <h1 className={`${ready ? "hero-ready" : ""} ${className}`}>
      <span className="block">
        {line1Pre && (
          <span
            className="hero-word whitespace-pre"
            style={{ transitionDelay: `${preDelay}ms` }}
          >
            {line1Pre}
          </span>
        )}
        {line1Italic && (
          <em className="hero-word italic" style={{ transitionDelay: `${italicDelay}ms` }}>
            {line1Italic}
          </em>
        )}
        {line1PostWords.map((w, i) => {
          const d = nextDelay;
          nextDelay += step;
          return (
            <React.Fragment key={`l1-${i}`}>
              {" "}
              <span className="hero-word" style={{ transitionDelay: `${d}ms` }}>
                {w}
              </span>
            </React.Fragment>
          );
        })}
      </span>
      <span className="block mt-1">
        {line2Words.map((w, i) => {
          const d = nextDelay;
          nextDelay += step;
          return (
            <React.Fragment key={`l2-${i}`}>
              <span className="hero-word" style={{ transitionDelay: `${d}ms` }}>
                {w}
              </span>
              {i < line2Words.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </span>
    </h1>
  );
}

/** Verbatim Seraia Section H1/H2 Word-by-Word Reveal */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  immediate = false,
  italicWords = [],
  baseDelay = 35,
  wordStepMs = 50,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
  italicWords?: string[];
  baseDelay?: number;
  wordStepMs?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (immediate) {
      let id2 = 0;
      const id1 = requestAnimationFrame(() => {
        id2 = requestAnimationFrame(() => setReady(true));
      });
      return () => {
        cancelAnimationFrame(id1);
        cancelAnimationFrame(id2);
      };
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setReady(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate]);

  const words = text.split(" ");
  const italicSet = new Set(italicWords.map((w) => w.toLowerCase()));

  return (
    <Tag ref={ref as never} className={`${ready ? "split-ready" : ""} ${className}`}>
      {words.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
        const isItalic = italicSet.has(clean);
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="split-mask">
              <span
                className={`split-word ${isItalic ? "italic" : ""}`}
                style={{ transitionDelay: `${baseDelay + idx * wordStepMs}ms` }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

/** Verbatim Seraia Container Scroll Reveal */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

export function MountFade({
  children,
  variant = "captions",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "captions" | "cta";
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let id1 = 0;
    let id2 = 0;
    id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => setMounted(true));
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, []);

  const baseClass = variant === "captions" ? "hero-captions-reveal" : "hero-cta-reveal";
  return <div className={`${baseClass} ${mounted ? "is-mounted" : ""} ${className}`}>{children}</div>;
}

/** Verbatim Seraia Closing Banner WAAPI Cursor Photo Trail (180x225, 120px, 1600ms) */
export function CampusCtaImageTrail({
  containerRef,
  images,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  images: string[];
}) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer || images.length === 0) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastX = -999;
    let lastY = -999;
    let imgIndex = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist < 120) return;

      lastX = x;
      lastY = y;

      const src = images[imgIndex % images.length];
      imgIndex += 1;

      const el = document.createElement("img");
      el.src = src;
      el.alt = "";
      el.setAttribute("aria-hidden", "true");
      const tilt = ((imgIndex % 5) - 2) * 2.2;
      Object.assign(el.style, {
        position: "absolute",
        left: `${x - 90}px`,
        top: `${y - 112}px`,
        width: "180px",
        height: "225px",
        objectFit: "cover",
        borderRadius: "2px",
        pointerEvents: "none",
        boxShadow: "0 18px 44px rgba(0, 0, 0, 0.32)",
        willChange: "transform, opacity",
      });
      layer.appendChild(el);

      const anim = el.animate(
        [
          { opacity: 0, transform: `scale(0.55) rotate(${tilt - 4}deg)` },
          { opacity: 0.92, transform: `scale(1) rotate(${tilt}deg)`, offset: 0.18 },
          { opacity: 0.92, transform: `scale(1) rotate(${tilt}deg)`, offset: 0.7 },
          { opacity: 0, transform: `scale(0.92) rotate(${tilt + 2}deg)` },
        ],
        {
          duration: 1600,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );

      anim.onfinish = () => el.remove();
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      container.removeEventListener("pointermove", onPointerMove);
      layer.innerHTML = "";
    };
  }, [containerRef, images]);

  return (
    <div
      ref={layerRef}
      className="hidden md:block absolute inset-0 z-[2] pointer-events-none overflow-hidden"
      aria-hidden="true"
    />
  );
}

export function CountUpNumber({
  target,
  decimals = 0,
  suffix = "",
  className = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();

  const [display, setDisplay] = useState<string>(`${format(target)}${suffix}`);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1600;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(`${format(target * eased)}${suffix}`);
            if (t < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              rafId = 0;
              setDisplay(`${format(target)}${suffix}`);
            }
          };
          rafId = requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        if (window.__divertekScroll) {
          window.__divertekScroll.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      aria-label="Back to top"
      className={`hidden md:inline-flex fixed right-4 bottom-4 z-30 h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--nav-glass)] text-[var(--ink)] backdrop-blur-md shadow-sm transition-all duration-300 hover:border-[var(--ink)] hover:-translate-y-0.5 cursor-pointer ${
        visible
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none translate-y-3"
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
    </button>
  );
}
