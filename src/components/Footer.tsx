"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND, SITE_IMAGES } from "@/data/site";
import { EditorialButton } from "./EditorialButton";
import { FooterWordmarkReveal } from "./SeraiaMotion";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[var(--night)] text-[var(--foam)] pt-20 pb-28 md:pt-28 md:pb-12">
      <div className="container-editorial">
        {/* Top 2-Column Split: Monumental 120px Letter-by-Letter Wordmark + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end pb-16 md:pb-20">
          <div className="lg:col-span-7">
            <Link
              href="/"
              className="group inline-flex items-center gap-4 text-[var(--foam)] transition-opacity duration-300 hover:opacity-80"
              aria-label="DIVERTEK Home"
            >
              <FooterWordmarkReveal
                text={BRAND.name}
                className="type-footer-wordmark block"
              />
            </Link>
            <div className="mt-5 flex items-center gap-3">
              <img
                src={SITE_IMAGES.logoLight}
                alt="DIVERTEK Solutions"
                className="h-7 w-auto object-contain opacity-90"
              />
            </div>
            <div className="mt-5 space-y-1 text-[15px] text-[var(--foam-muted)]">
              <p>{BRAND.address}</p>
              <p className="pt-0.5 text-[13px] tracking-[0.02em]">
                Ottawa, Ontario · Bilingual IT &amp; Cybersecurity Academy
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:max-w-[440px] lg:ml-auto w-full">
            <h3
              className="text-[22px] sm:text-[24px] leading-[1.3] text-[var(--foam)]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Notes from the academy
            </h3>
            <p className="mt-2 text-[14px] text-[var(--foam-muted)]">
              Upcoming Ottawa cohort start dates, workshops, and scholarship updates.
            </p>
            {subscribed ? (
              <div
                role="status"
                className="mt-5 rounded-[2px] border border-[var(--night-line)] bg-white/[0.04] px-4 py-3.5 text-[14px] text-[var(--foam)]"
              >
                Thank you — we’ll keep you updated on upcoming cohorts.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="field-dark flex-1"
                />
                <EditorialButton type="submit" variant="light" className="sm:w-auto w-full shrink-0">
                  Submit
                </EditorialButton>
              </form>
            )}
          </div>
        </div>

        {/* Architectural Divider + 4 Equal Columns */}
        <div className="border-t border-[var(--night-line)] pt-14 pb-14 lg:pr-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">Programs</p>
              <ul className="space-y-1.5 md:space-y-2.5 text-[15px]">
                <li>
                  <Link href="/programs#it-support" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    IT Support Specialist
                  </Link>
                </li>
                <li>
                  <Link href="/programs#networking" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Network Technician
                  </Link>
                </li>
                <li>
                  <Link href="/programs#cybersecurity" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Cybersecurity Analyst
                  </Link>
                </li>
                <li>
                  <Link href="/programs#red-team" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Red Team &amp; Ethical Hacking
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">Navigation</p>
              <ul className="space-y-1.5 md:space-y-2.5 text-[15px]">
                <li>
                  <Link href="/" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/programs" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Programs
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">Connect</p>
              <ul className="space-y-1.5 md:space-y-2.5 text-[15px]">
                <li>
                  <a href={BRAND.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={BRAND.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href={BRAND.social.tiktok} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    TikTok
                  </a>
                </li>
                <li>
                  <a href={BRAND.social.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-medium text-[var(--foam-muted)] mb-4">Contact</p>
              <ul className="space-y-1.5 md:space-y-2.5 text-[15px] text-[var(--foam)]/85">
                <li>
                  <a href={BRAND.loginUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Student log in
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300">
                    Contact desk
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${BRAND.email}`} className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] hover:opacity-60 transition-opacity duration-300 break-all">
                    {BRAND.email}
                  </a>
                </li>
                <li className="pt-0.5">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex min-h-[40px] md:min-h-[32px] items-center text-[var(--foam)] underline underline-offset-4 decoration-[var(--night-line)] hover:decoration-[var(--foam)] hover:opacity-70 transition-all duration-300"
                  >
                    {BRAND.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="border-t border-[var(--night-line)] pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[var(--foam-muted)] lg:pr-16">
          <p>{BRAND.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/terms-of-service" className="inline-flex min-h-[36px] md:min-h-0 items-center hover:text-[var(--foam)] transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="/privacy-policy" className="inline-flex min-h-[36px] md:min-h-0 items-center hover:text-[var(--foam)] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="inline-flex min-h-[36px] md:min-h-0 items-center hover:text-[var(--foam)] transition-colors duration-300">
              Cookies Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
