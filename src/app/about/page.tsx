import type { Metadata } from "next";
import { BRAND, PARTNERS, SITE_IMAGES, TEAM_MEMBERS } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { EditorialButton } from "@/components/EditorialButton";
import { CampusCtaBanner } from "@/components/CampusCtaBanner";
import {
  LineReveal,
  ParallaxPhoto,
  Reveal,
  SplitHeading,
} from "@/components/SeraiaMotion";

export const metadata: Metadata = {
  title: "About — DIVERTEK Academy | Cybersecurity Training & IT Careers",
  description:
    "At DIVERTEK Academy, we’re on a mission to bridge the diversity gap in Tech through practical, hands-on IT and cybersecurity education in Ottawa.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--paper)] text-[var(--body)]">
      <PageHeader
        eyebrow="Our mission · Founded 2022 in Ottawa"
        title="Empowering Diverse Talent Through Real-World IT Training."
        lead="At DIVERTEK Academy, we’re on a mission to bridge the diversity gap in Tech by providing practical, hands-on education that leads to real career opportunities in the IT industry."
        backHref="/"
        backLabel="Back to home"
      />

      {/* Mission Split */}
      <section className="pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <SplitHeading
                text="Let’s shape the future of tech together."
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Partner with DIVERTEK to create real opportunities for aspiring Tech professionals. Together, we can drive diversity, strengthen the workforce, and shape the future of IT."
                className="type-lead mt-6 max-w-[540px] text-[var(--body)]"
              />

              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-[var(--line)] pt-8">
                <div>
                  <p
                    className="text-[38px] leading-none text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    2022
                  </p>
                  <p className="type-caption mt-2">Founded in Ottawa</p>
                </div>
                <div>
                  <p
                    className="text-[38px] leading-none text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    FR / EN
                  </p>
                  <p className="type-caption mt-2">Bilingual mentorship</p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <EditorialButton href={BRAND.bookingUrl} external variant="primary">
                  Book a call today
                </EditorialButton>
                <EditorialButton href="/programs" variant="ghost">
                  Explore programs
                </EditorialButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Reveal>
                <ParallaxPhoto
                  src={SITE_IMAGES.aboutMission}
                  alt="DIVERTEK Academy leadership and instruction"
                  className="aspect-[4/3] w-full"
                  strength={28}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team — Omar Elmi & Hamza Abdi */}
      <section className="bg-[var(--stone)] py-24 md:py-36">
        <div className="container-editorial">
          <div className="max-w-[740px] mb-14 md:mb-16">
            <SplitHeading
              text="Meet the experts behind DIVERTEK Academy"
              as="h2"
              className="type-h2"
            />
            <LineReveal
              text="A passionate team of instructors, engineers, and Tech professionals committed to empowering students through hands-on IT education and real-world career support."
              className="type-body mt-5 text-[var(--body)]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 90}>
                <article className="group flex flex-col">
                  <div className="card-photo-frame aspect-[4/3] w-full">
                    <img
                      src={member.image}
                      alt={member.name}
                      style={{ objectPosition: member.objectPosition }}
                      className="card-photo-media grayscale-[30%] group-hover:grayscale-0"
                    />
                  </div>
                  <div className="pt-6 border-t border-[var(--line-strong)] mt-6">
                    <p className="type-eyebrow text-[var(--accent)] mb-1.5">
                      {member.role}
                    </p>
                    <h3 className="type-h3 text-[var(--ink)] mb-4">
                      {member.name}
                    </h3>
                    <div className="space-y-3 type-small text-[var(--body)]">
                      {member.bio.map((paragraph) => (
                        <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="bg-[var(--paper)] py-24 md:py-32">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <SplitHeading text="Global technology partners" as="h2" className="type-h2" />
              <p className="type-body mt-4 max-w-[660px] text-[var(--body)]">
                Your training is backed by partnerships with Cisco, CompTIA, Fortinet, Dell, Avaya, and Microsoft — the same companies shaping the future of IT. This means you don’t just learn theory: you gain hands-on experience, industry-recognized certifications, and career skills employers trust worldwide.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {PARTNERS.map((p, idx) => (
              <Reveal key={p.name} delay={idx * 50}>
                <div className="h-[100px] border border-[var(--line)] bg-white flex items-center justify-center p-5 transition-colors duration-300 hover:border-[var(--ink)]">
                  <img
                    src={p.src}
                    alt={p.name}
                    className={`${p.className} max-w-full object-contain`}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CampusCtaBanner
        heading="Partner with DIVERTEK."
        body="Create real opportunities for aspiring Tech professionals, or book a call to join our next Ottawa cohort."
        primaryLabel="Book a call today"
        secondaryLabel="Contact our team"
        secondaryHref="/contact"
      />
    </div>
  );
}
