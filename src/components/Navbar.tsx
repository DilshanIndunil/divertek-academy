"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { BRAND, NAV_LINKS, SITE_IMAGES } from "@/data/site";
import { EditorialButton } from "./EditorialButton";
import { useTheme } from "./ThemeProvider";

type NavSurface = "hero" | "top" | "solid";

const TOP_OFFSET = 8;
const FRAME_DELTA_THRESHOLD = 4;
const CUMULATIVE_DRAG_THRESHOLD = 28;
const HERO_OFFSCREEN_STAGE_MS = 560;

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const isHome = pathname === "/";

  const [pastHero, setPastHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const prevPathRef = useRef(pathname);
  const surfaceRef = useRef<NavSurface>(isHome ? "hero" : "top");
  const hiddenRef = useRef(false);
  const lastYRef = useRef(0);
  const anchorYRef = useRef(0);
  const drawerOpenRef = useRef(false);
  const stageSolidTimerRef = useRef<number | null>(null);

  const applyNavDom = (surface: NavSurface, hidden: boolean) => {
    const root = document.documentElement;
    if (surface !== surfaceRef.current || root.getAttribute("data-nav") !== surface) {
      surfaceRef.current = surface;
      root.setAttribute("data-nav", surface);
    }
    const hiddenStr = hidden ? "true" : "false";
    if (hidden !== hiddenRef.current || root.getAttribute("data-nav-hidden") !== hiddenStr) {
      hiddenRef.current = hidden;
      root.setAttribute("data-nav-hidden", hiddenStr);
    }
  };

  const clearStageTimer = () => {
    if (stageSolidTimerRef.current !== null) {
      window.clearTimeout(stageSolidTimerRef.current);
      stageSolidTimerRef.current = null;
    }
  };

  useLayoutEffect(() => {
    clearStageTimer();
    const isRouteChange = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    drawerOpenRef.current = false;
    setDrawerOpen(false);

    if (typeof window === "undefined") return;
    if (isRouteChange && !window.location.hash) {
      window.__divertekScroll?.stop();
      window.scrollTo(0, 0);
    }

    const y = window.scrollY;
    lastYRef.current = y;
    anchorYRef.current = y;
    const initSurface: NavSurface = y <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid";
    applyNavDom(initSurface, false);
    setPastHero(y > 420);
  }, [pathname, isHome]);

  useEffect(() => {
    drawerOpenRef.current = drawerOpen;
    clearStageTimer();
    const y = window.scrollY;
    if (drawerOpen) {
      applyNavDom(y <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid", false);
    } else if (y <= TOP_OFFSET) {
      applyNavDom(isHome ? "hero" : "top", false);
    }
  }, [drawerOpen, isHome]);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const frameDelta = y - lastYRef.current;
      const cumDelta = y - anchorYRef.current;
      lastYRef.current = y;

      setPastHero((prev) => {
        const next = y > 420;
        return prev === next ? prev : next;
      });

      if (y <= TOP_OFFSET) {
        clearStageTimer();
        anchorYRef.current = y;
        applyNavDom(isHome ? "hero" : "top", false);
        return;
      }

      if (drawerOpenRef.current) {
        clearStageTimer();
        anchorYRef.current = y;
        applyNavDom("solid", false);
        return;
      }

      const curSurface = surfaceRef.current;
      const curHidden = hiddenRef.current;

      if (curSurface === "hero" || curSurface === "top") {
        if (!curHidden && (frameDelta >= FRAME_DELTA_THRESHOLD || y > 24)) {
          anchorYRef.current = y;
          applyNavDom(curSurface, true);
          clearStageTimer();
          stageSolidTimerRef.current = window.setTimeout(() => {
            stageSolidTimerRef.current = null;
            if (hiddenRef.current && window.scrollY > TOP_OFFSET) {
              applyNavDom("solid", true);
            }
          }, HERO_OFFSCREEN_STAGE_MS);
        } else if (
          curHidden &&
          (frameDelta <= -FRAME_DELTA_THRESHOLD || cumDelta <= -CUMULATIVE_DRAG_THRESHOLD)
        ) {
          clearStageTimer();
          anchorYRef.current = y;
          applyNavDom("solid", false);
        } else if (curHidden && frameDelta > 0) {
          anchorYRef.current = y;
        }
        return;
      }

      if (!curHidden) {
        if (frameDelta >= FRAME_DELTA_THRESHOLD || cumDelta >= CUMULATIVE_DRAG_THRESHOLD) {
          anchorYRef.current = y;
          applyNavDom("solid", true);
        } else if (frameDelta < 0) {
          anchorYRef.current = y;
        }
      } else {
        if (frameDelta <= -FRAME_DELTA_THRESHOLD || cumDelta <= -CUMULATIVE_DRAG_THRESHOLD) {
          anchorYRef.current = y;
          applyNavDom("solid", false);
        } else if (frameDelta > 0) {
          anchorYRef.current = y;
        }
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      clearStageTimer();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleThemeToggle = () => {
    const nextDark = document.documentElement.getAttribute("data-theme") !== "dark";
    document.documentElement.classList.toggle("dark", nextDark);
    toggleTheme();
  };

  return (
    <>
      <header
        onFocusCapture={() => {
          if (hiddenRef.current) {
            clearStageTimer();
            const y = window.scrollY;
            applyNavDom(y <= TOP_OFFSET ? (isHome ? "hero" : "top") : "solid", false);
          }
        }}
        className="nav-wrap"
      >
        {/* DESKTOP FLOATING CAPSULE (Verbatim Seraia 64px) */}
        <nav
          aria-label="Primary navigation"
          className="nav-bar hidden lg:flex mx-auto w-full max-w-[1300px] h-[64px] rounded-[16px] items-center justify-between"
        >
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center shrink-0"
            aria-label="DIVERTEK Solutions Home"
          >
            <img
              src={SITE_IMAGES.logoDark}
              alt="DIVERTEK Solutions"
              className="dt-brand-logo-dark h-8 w-auto object-contain"
            />
            <img
              src={SITE_IMAGES.logoLight}
              alt="DIVERTEK Solutions"
              className="dt-brand-logo-light h-8 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-[24px] min-[1440px]:gap-[36px]">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="nav-ink py-[8px] text-[15px] font-medium leading-[1.2] hover:opacity-55"
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={BRAND.loginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-ink py-[8px] text-[15px] font-medium leading-[1.2] hover:opacity-55"
            >
              Log in
            </a>
          </div>

          <div className="flex items-center gap-[14px] min-[1440px]:gap-[20px] shrink-0">
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="nav-ink nav-theme-btn inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              ) : (
                <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
              )}
            </button>

            <a
              href={BRAND.phoneHref}
              className="nav-ink hidden min-[1440px]:inline-block text-[15px] font-medium hover:opacity-55 whitespace-nowrap"
            >
              {BRAND.phone}
            </a>

            <EditorialButton href={BRAND.bookingUrl} external variant="primary" className="nav-cta">
              Enroll today
            </EditorialButton>
          </div>
        </nav>

        {/* MOBILE / TABLET SINGLE MORPHING GLASS CARD */}
        <div
          data-open={drawerOpen ? "true" : "false"}
          className="nav-phone-card lg:hidden w-full"
        >
          <div className="flex h-[64px] items-center justify-between pl-[20px] pr-[8px]">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex min-h-[44px] items-center"
              aria-label="DIVERTEK Solutions Home"
            >
              <img
                src={SITE_IMAGES.logoDark}
                alt="DIVERTEK Solutions"
                className="dt-brand-logo-dark h-7 w-auto object-contain"
              />
              <img
                src={SITE_IMAGES.logoLight}
                alt="DIVERTEK Solutions"
                className="dt-brand-logo-light h-7 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                onClick={handleThemeToggle}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                className="nav-ink nav-theme-btn inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border cursor-pointer"
              >
                {theme === "light" ? (
                  <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                ) : (
                  <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                aria-expanded={drawerOpen}
                aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
                className="nav-ink inline-flex h-[44px] w-[76px] items-center justify-center text-[13px] font-medium tracking-[0.01em] cursor-pointer"
              >
                {drawerOpen ? "Close" : "Menu"}
              </button>
            </div>
          </div>

          <div
            data-open={drawerOpen ? "true" : "false"}
            className="nav-phone-drawer"
            aria-hidden={!drawerOpen}
          >
            <div className="nav-phone-drawer-inner">
              <div className="max-h-[calc(100svh-100px)] overflow-y-auto px-[20px] pt-[4px] pb-[20px]">
                <div>
                  {[
                    ...NAV_LINKS,
                    { label: "FAQ", href: "/#faq" },
                    { label: "Terms of Service", href: "/terms-of-service" },
                    { label: "Privacy Policy", href: "/privacy-policy" },
                  ].map((item) => {
                    const active = isNavActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        tabIndex={drawerOpen ? 0 : -1}
                        onClick={() => setDrawerOpen(false)}
                        className={`nav-drawer-link flex min-h-[46px] items-center justify-between border-t border-[var(--line)] py-[12px] text-[21px] leading-tight ${
                          active ? "text-[var(--accent)]" : "text-[var(--ink)]"
                        }`}
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="border-t border-[var(--line)] pt-[16px] mt-2 space-y-3">
                  <EditorialButton
                    href={BRAND.loginUrl}
                    external
                    variant="ghost"
                    fullWidth
                    onClick={() => setDrawerOpen(false)}
                  >
                    Student log in
                  </EditorialButton>
                  <EditorialButton
                    href={BRAND.bookingUrl}
                    external
                    variant="primary"
                    fullWidth
                    onClick={() => setDrawerOpen(false)}
                  >
                    Enroll today
                  </EditorialButton>
                  <a
                    href={BRAND.phoneHref}
                    tabIndex={drawerOpen ? 0 : -1}
                    className="flex min-h-[40px] items-center justify-center text-[15px] font-medium text-[var(--body)]"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Persistent Mobile Sticky Bottom Booking Bar (Verbatim Seraia past hero fold) */}
      {!drawerOpen && (!isHome || pastHero) && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--line)] bg-[var(--nav-glass)] px-[14px] pt-[10px] pb-[14px] backdrop-blur-[16px]">
          <EditorialButton href={BRAND.bookingUrl} external variant="primary" fullWidth>
            Book a call today
          </EditorialButton>
        </div>
      )}
    </>
  );
}
