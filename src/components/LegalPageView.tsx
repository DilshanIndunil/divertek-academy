import type { LegalSection } from "@/data/legal";
import { PageHeader } from "./PageHeader";
import { CampusCtaBanner } from "./CampusCtaBanner";
import { Reveal } from "./SeraiaMotion";

export function LegalPageView({
  breadcrumb,
  title,
  intro,
  updated = "September 18, 2025",
  leadParagraph,
  sections,
}: {
  breadcrumb: string;
  title: string;
  intro: string;
  updated?: string;
  leadParagraph: string;
  sections: LegalSection[];
}) {
  return (
    <div className="bg-[var(--paper)] text-[var(--body)]">
      <PageHeader
        eyebrow={`${breadcrumb} · Last updated ${updated}`}
        title={title}
        lead={intro}
        backHref="/"
        backLabel="Back to home"
      />

      <section className="pb-24 md:pb-32">
        <div className="container-editorial">
          <div className="max-w-[780px] border-t border-[var(--line)] pt-12">
            <p className="type-lead mb-12 text-[var(--ink)]">{leadParagraph}</p>

            <div className="space-y-10">
              {sections.map((section, idx) => (
                <Reveal key={section.heading} delay={idx * 40}>
                  <div className="pb-8 border-b border-[var(--line)] last:border-b-0">
                    <h2 className="type-h3 mb-4 text-[var(--ink)]">
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((p) => (
                      <p key={p} className="type-body mb-3 last:mb-0 text-[var(--body)]">
                        {p}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="mt-3 space-y-2.5 type-body text-[var(--body)]">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3">
                            <span
                              className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CampusCtaBanner
        heading="Questions about our policies?"
        body="Write to our Ottawa desk. A real advisor answers, usually within the hour."
        primaryLabel="Contact us"
        primaryHref="/contact"
        primaryExternal={false}
        secondaryLabel="Explore programs"
        secondaryHref="/programs"
      />
    </div>
  );
}
