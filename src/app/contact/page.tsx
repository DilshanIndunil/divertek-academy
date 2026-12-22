import type { Metadata } from "next";
import { BRAND } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormClient } from "@/components/ContactFormClient";
import { CampusCtaBanner } from "@/components/CampusCtaBanner";
import { Reveal } from "@/components/SeraiaMotion";

export const metadata: Metadata = {
  title: "Contact — DIVERTEK Academy | Ottawa, ON",
  description:
    "Connect with DIVERTEK Academy in Ottawa for IT & cybersecurity program inquiries, partnerships, or advising.",
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--paper)] text-[var(--body)]">
      <PageHeader
        eyebrow="Let’s connect · Ottawa, Ontario"
        title="Get in touch."
        lead="At DIVERTEK Academy, we’re on a mission to bridge the diversity gap in Tech by providing practical, hands-on education that leads to real career opportunities in the IT industry. Whether you’re a prospective student, partner, or just curious, we’d love to hear from you."
        backHref="/"
        backLabel="Back to home"
      />

      <section className="pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="mb-8">
                  <p className="type-eyebrow text-[var(--accent)] mb-2">Why DIVERTEK</p>
                  <p className="type-body text-[var(--body)]">
                    At DIVERTEK, we believe that access to high-quality IT education can transform lives. Whether you’re exploring programs, interested in partnerships, or need more information, we’re here to help.
                  </p>
                </div>
                <dl className="border-t border-[var(--line)]">
                  <div className="border-b border-[var(--line)] py-6">
                    <dt className="type-caption mb-1.5">Address</dt>
                    <dd className="type-lead text-[var(--ink)]">{BRAND.address}</dd>
                  </div>
                  <div className="border-b border-[var(--line)] py-6">
                    <dt className="type-caption mb-1.5">Phone</dt>
                    <dd>
                      <a
                        href={BRAND.phoneHref}
                        className="type-lead text-[var(--ink)] hover:opacity-65 transition-opacity"
                      >
                        {BRAND.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="border-b border-[var(--line)] py-6">
                    <dt className="type-caption mb-1.5">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="type-lead text-[var(--ink)] hover:opacity-65 transition-opacity"
                      >
                        {BRAND.email}
                      </a>
                    </dd>
                  </div>
                  <div className="border-b border-[var(--line)] py-6">
                    <dt className="type-caption mb-1.5">Languages</dt>
                    <dd className="type-lead text-[var(--ink)]">
                      English &amp; French bilingual support
                    </dd>
                  </div>
                  <div className="border-b border-[var(--line)] py-6">
                    <dt className="type-caption mb-1.5">Campus Formats</dt>
                    <dd className="type-small text-[var(--body)]">
                      In-class, live online, self-paced, and blended cohorts — evenings, weekends, or full-time.
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <ContactFormClient />
              </Reveal>
            </div>
          </div>

          {/* Embedded Ottawa Office Map (Verbatim Seraia framed map) */}
          <div className="mt-20">
            <Reveal>
              <div className="w-full h-[320px] sm:h-[440px] lg:h-[520px] border border-[var(--line)] bg-[var(--stone)] overflow-hidden">
                <iframe
                  title="DIVERTEK Academy — 2100 Thurston drive, suite 33, Ottawa, ON, K1G 4K8"
                  src="https://maps.google.com/maps?q=2100+Thurston+Drive,+Suite+33,+Ottawa,+ON,+K1G+4K8&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="map-editorial h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]">
                <p className="type-caption">{BRAND.address}</p>
                <a
                  href="https://maps.google.com/?q=2100+Thurston+Drive,+Suite+33,+Ottawa,+ON,+K1G+4K8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial self-start sm:self-auto"
                >
                  <span>Open in Google Maps</span>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CampusCtaBanner
        heading="Prefer to speak directly?"
        body="Schedule a quick 1-on-1 call to review start dates, certification pathways, and flexible installment plans."
        primaryLabel="Book a call today"
        secondaryLabel="Explore programs"
        secondaryHref="/programs"
      />
    </div>
  );
}
