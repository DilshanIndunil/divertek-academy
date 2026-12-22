import type { Metadata } from "next";
import { BRAND, SITE_IMAGES, WHY_CHOOSE_ITEMS } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { EditorialButton } from "@/components/EditorialButton";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";
import { CampusCtaBanner } from "@/components/CampusCtaBanner";
import { ParallaxPhoto, Reveal } from "@/components/SeraiaMotion";

export const metadata: Metadata = {
  title: "Programs — DIVERTEK Academy | Cybersecurity & IT Training",
  description:
    "Explore career-ready IT, Networking, Cybersecurity Analyst, and Ethical Hacking programs with hands-on labs and Cisco/CompTIA certification prep.",
};

export default function ProgramsPage() {
  return (
    <div className="bg-[var(--paper)] text-[var(--body)]">
      <PageHeader
        eyebrow="Career-ready training · 4 Tracks · 173+ Labs"
        title="Explore career-ready IT programs."
        lead="Whether you’re just starting out or looking to upskill, our hands-on programs are designed to help you build in-demand IT skills and industry-recognized certifications, fast."
        backHref="/"
        backLabel="Back to home"
      />

      {/* Editorial Feature Photo + 3 Hairline Pillars */}
      <section className="pb-14">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <ParallaxPhoto
                  src={SITE_IMAGES.programsHero}
                  alt="DIVERTEK student preparing for IT support certification"
                  className="aspect-[4/3] w-full"
                  strength={24}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-7">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 65}>
                  <div className="benefit-cell">
                    <p className="type-caption text-[var(--accent)] mb-2">{item.number}</p>
                    <h3 className="type-h4 text-[var(--ink)] mb-2">{item.title}</h3>
                    <p className="type-small text-[var(--body)]">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <EditorialButton href={BRAND.bookingUrl} external variant="primary">
              Book a call today
            </EditorialButton>
            <EditorialButton href="/contact" variant="ghost">
              Ask an advisor
            </EditorialButton>
          </div>
        </div>
      </section>

      <ProgramsExplorer />

      <CampusCtaBanner
        heading="Ready to choose your track?"
        body="Book a free advising call with DIVERTEK Academy in Ottawa to review start dates and installment plans."
        primaryLabel="Book a call today"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </div>
  );
}
