import React from "react";
import Link from "next/link";
import {
  Award,
  Briefcase,
  Clock,
  Globe2,
  Laptop,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  BRAND,
  GRADUATE_GALLERY,
  PARTNERS,
  SITE_IMAGES,
  SKILL_MARQUEE,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from "@/data/site";
import { FULL_PROGRAMS, HOME_CURRICULUM_CARDS } from "@/data/programs";
import { EditorialButton, EditorialLink } from "@/components/EditorialButton";
import {
  CountUpNumber,
  HeroDisplayTitle,
  HeroScrollStage,
  LineReveal,
  MountFade,
  ParallaxOffset,
  ParallaxPhoto,
  Reveal,
  ScrollScrubQuote,
  SplitHeading,
  StickyPillarPanel,
} from "@/components/SeraiaMotion";
import { ProgramCard } from "@/components/ProgramCard";
import { TracksHoverList } from "@/components/TracksHoverList";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CampusCtaBanner } from "@/components/CampusCtaBanner";

const ACADEMY_STATS = [
  { value: 12, suffix: " wks", label: "Accelerated career-ready track" },
  { value: 173, suffix: "+", label: "Hands-on cyber & network labs" },
  { value: 6, suffix: "", label: "Global certification partners" },
  { value: 2022, suffix: "", label: "Founded in Ottawa, Ontario" },
];

const FOUR_ACADEMY_PILLARS = [
  {
    id: "labs",
    prefix: "Hands-on",
    title: "Labs",
    description:
      "Over 173 real-world drills across hardware, Cisco routing, endpoint defense, and ethical hacking — never theory alone.",
    image: "/images/generated/light/ccst-it-support-light.jpg",
    imageDark: "/images/generated/networking-basics-clean.jpg",
    href: "/programs#networking",
    linkLabel: "Explore networking labs",
  },
  {
    id: "bilingual",
    prefix: "Bilingual",
    title: "Mentors",
    description:
      "Choose to study in French or English with practitioners who understand your background and guide every step.",
    image: "/images/generated/about-mission-clean.jpg",
    imageDark: "/images/generated/about-mission-clean.jpg",
    href: "/about",
    linkLabel: "Meet our instructors",
  },
  {
    id: "credentials",
    prefix: "Global",
    title: "Credentials",
    description:
      "CompTIA A+, Network+, Security+, CCST Networking, Cisco Ethical Hacker, and M365 Admin — trusted by Canadian employers.",
    image: "/images/generated/light/intro-cyber-light.jpg",
    imageDark: "/images/generated/cyber-threat-clean.jpg",
    href: "/programs#cybersecurity",
    linkLabel: "See certification tracks",
  },
  {
    id: "launch",
    prefix: "Career",
    title: "Launch",
    description:
      "1-on-1 resume coaching, technical mock interviews, and portfolio projects designed to land your first IT role.",
    image: "/images/generated/light/network-defense-light.jpg",
    imageDark: "/images/ref/7m1ZTGGyLr0pZEZ5z7YpB2IMnLI.jpg",
    href: "/contact",
    linkLabel: "Book an advising call",
  },
];

const STUDENT_PERKS = [
  {
    icon: "clock",
    title: "Career-ready in 8–12 weeks",
    description: "Intensive cohorts offered evenings, weekends, or full-time to fit your schedule.",
  },
  {
    icon: "globe",
    title: "Bilingual FR & EN instruction",
    description: "Learn comfortably in French or English with dedicated bilingual mentors.",
  },
  {
    icon: "award",
    title: "Government-recognized credentials",
    description: "CompTIA and Cisco certifications accepted by federal and provincial IT teams.",
  },
  {
    icon: "laptop",
    title: "Laptops & software provided",
    description: "In-class learners receive training laptops, internet, and enterprise lab tools.",
  },
  {
    icon: "shield",
    title: "Real offensive & defensive labs",
    description: "Practice penetration testing, vulnerability scans, firewalls, and forensics.",
  },
  {
    icon: "briefcase",
    title: "1-on-1 career coaching",
    description: "Resume building, LinkedIn optimization, and mock interviews after completion.",
  },
];

const SCHEDULE_ROWS = [
  { label: "IT Support Specialist", value: "12 weeks · 72 hours + 2-wk practicum" },
  { label: "Network Technician", value: "4 modules × 4 weeks · 56 labs" },
  { label: "Cybersecurity Analyst", value: "4 progressive modules · 83 labs" },
  { label: "Red Team & Ethical Hacking", value: "12 weeks · 34 offensive labs" },
];

const CAMPUS_INFO_ROWS = [
  { label: "Address", value: BRAND.address },
  { label: "Formats", value: "In-class · Live online · Self-paced · Blended" },
  { label: "Languages", value: "English & French bilingual support" },
  { label: "Installments", value: "Flexible monthly tuition plans available" },
];

function PerkIcon({ kind }: { kind: string }) {
  const props = {
    className: "benefit-cell-icon h-[22px] w-[22px] text-[var(--ink)]",
    strokeWidth: 1.4,
  };
  switch (kind) {
    case "clock":
      return <Clock {...props} />;
    case "globe":
      return <Globe2 {...props} />;
    case "award":
      return <Award {...props} />;
    case "laptop":
      return <Laptop {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    default:
      return <Briefcase {...props} />;
  }
}

export default function HomePage() {
  const [tallProgram, ...gridPrograms] = FULL_PROGRAMS;
  const programHoverPairs = [
    {
      light: "/images/generated/light/ccst-it-support-light.jpg",
      dark: "/images/ref/krY3qpu26A0LsQP0Nn6ilnq45c.jpeg",
    },
    {
      light: "/images/generated/light/network-devices-light.jpg",
      dark: "/images/generated/network-devices-clean.jpg",
    },
    {
      light: "/images/generated/light/cyber-threat-light.jpg",
      dark: "/images/generated/cyber-threat-clean.jpg",
    },
    {
      light: "/images/generated/light/endpoint-security-light.jpg",
      dark: "/images/ref/QX4p7rxvU7a8Y42KFC80vBGI6A.jpg",
    },
  ];

  const featuredReviews = TESTIMONIALS;

  return (
    <div className="bg-[var(--paper)] text-[var(--body)]">
      {/* 1. FULL-VIEWPORT EDITORIAL HERO — VERBATIM SERAIA MILLISECOND SCHEDULE */}
      <HeroScrollStage className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end bg-[var(--night)]">
        <picture className="hero-picture-shell">
          <source media="(max-width: 767px)" srcSet="/images/divertek/hero-home-mobile.jpg" />
          <img
            src="/images/divertek/hero-home.jpg"
            alt="DIVERTEK Academy cybersecurity operations lab and IT training studio in Ottawa"
            className="hero-picture-img"
          />
        </picture>

        {/* Balanced Dark Vignette Scrims (verbatim Seraia) */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,15,13,0.24) 0%, rgba(16,15,13,0.2) 34%, rgba(16,15,13,0.72) 66%, rgba(16,15,13,0.88) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,15,13,0.34) 0%, rgba(16,15,13,0.46) 44%, rgba(16,15,13,0.68) 78%, rgba(16,15,13,0.8) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="container-editorial hero-scroll-copy relative z-10 pt-[220px] pb-16 md:pt-28 md:pb-20 lg:pb-24">
          {/* Desktop Flanking Metadata Row (1000ms -> 2100ms, y: 10px -> 0) */}
          <MountFade variant="captions">
            <div
              className="hidden md:flex items-center justify-between text-[15px] leading-[1.45] text-[var(--foam)]/92 mb-12 lg:mb-14"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <div>
                <p className="text-[var(--foam)]">Founded 2022</p>
                <p className="text-[13px] font-sans text-[var(--foam)]/78">
                  Ottawa, Ontario · Bilingual FR &amp; EN
                </p>
              </div>
              <div className="text-right">
                <p className="text-[var(--foam)]">No. 1 Tech School</p>
                <p className="text-[13px] font-sans text-[var(--foam)]/78">
                  Cisco · CompTIA · Fortinet · Dell
                </p>
              </div>
            </div>
          </MountFade>

          {/* Centered Display H1 (50ms / 200ms / 300ms pause / 500ms..950ms, 900ms, blur 8px) */}
          <div className="mx-auto max-w-[1160px] text-center">
            <HeroDisplayTitle
              line1Pre="Launch a "
              line1Italic="career"
              line1Post="in Tech"
              line2="no matter where you start"
              className="type-display text-[var(--foam)]"
            />

            {/* Hero Subtitle (Line 1: 80ms->780ms, Line 2: 830ms->1530ms, 700ms, y: 14px) */}
            <LineReveal
              text="Practical, job-ready IT and cybersecurity training taught in French and English, with 173+ hands-on labs and mentorship every step of the way."
              immediate
              startDelay={80}
              lineStepMs={750}
              durationMs={700}
              className="type-lead mx-auto mt-6 max-w-[700px] text-[var(--foam)]/92"
            />

            {/* Dual CTA Pair (0ms -> 900ms soft fade) */}
            <MountFade variant="cta">
              <div className="mt-8 md:mt-10 grid grid-cols-2 sm:inline-flex items-center justify-center gap-3 w-full sm:w-auto">
                <EditorialButton
                  href={BRAND.bookingUrl}
                  external
                  variant="light"
                  className="w-full sm:w-auto px-2.5 sm:px-[22px] text-[14px] sm:text-[15px]"
                >
                  Enroll today
                </EditorialButton>
                <EditorialButton
                  href="/programs"
                  variant="glass"
                  className="w-full sm:w-auto px-2.5 sm:px-[22px] text-[14px] sm:text-[15px]"
                >
                  See programs
                </EditorialButton>
              </div>
            </MountFade>
          </div>
        </div>
      </HeroScrollStage>

      {/* 2. INFINITE SKILLS & CERTIFICATION TICKER STRIP (Verbatim Seraia Band 2) */}
      <section
        aria-label="Core disciplines and certification partners"
        className="border-b border-[var(--line)] bg-[var(--paper)] py-5"
      >
        <div
          className="marquee-shell marquee-edge-mask"
          style={{ ["--marquee-duration" as string]: "44s" }}
        >
          <div className="marquee-track items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
                {SKILL_MARQUEE.map((skill, idx) => (
                  <React.Fragment key={`${dup}-${skill}`}>
                    <Link
                      href="/programs"
                      className="group flex flex-col items-center justify-center px-9 sm:px-12 text-center transition-all duration-300 hover:opacity-55"
                    >
                      <span
                        className="text-[14px] sm:text-[15px] italic tracking-[0.06em] text-[var(--ink)] uppercase"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {skill}
                      </span>
                      <span className="mt-0.5 text-[13px] text-[var(--muted)]">
                        {PARTNERS[idx % PARTNERS.length].name}
                      </span>
                    </Link>
                    <span
                      className="inline-flex items-center gap-2 px-4 text-[var(--ink)]/75 text-[15px]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>DIVERTEK</span>
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL ACADEMY INTRO + PARALLAX POLAROID COLLAGE + 4 COUNT-UP STATS */}
      <section className="py-20 md:py-32 lg:py-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <SplitHeading
                text="Why students choose DIVERTEK Academy"
                as="h2"
                className="type-h2 text-balance"
              />
              <LineReveal
                text="In just 8–12 weeks, DIVERTEK helps you gain the certifications, hands-on projects, and career coaching you need to graduate job-ready and confident in Tech."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-lead mt-6 max-w-[540px] text-[var(--body)]"
              />
              <Reveal delay={120}>
                <p className="type-body mt-4 max-w-[540px] text-[var(--body)]">
                  Launch your IT career in weeks, not years. No experience? No problem — we start from the basics and help you grow with hands-on labs, real-world projects, and certifications like CompTIA, Cisco, and Microsoft 365.
                </p>
                <p className="type-small mt-5 text-[var(--muted)]">
                  Omar Elmi &amp; Hamza Abdi, serving Ottawa learners since 2022
                </p>
              </Reveal>

              <div className="mt-8 space-y-5 border-t border-[var(--line)] pt-7 max-w-[520px]">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.number} className="flex gap-4">
                    <span className="type-caption text-[var(--accent)] shrink-0 pt-1">
                      {item.number}
                    </span>
                    <div>
                      <p className="text-[16px] font-medium text-[var(--ink)]">
                        {item.title}
                      </p>
                      <p className="type-small text-[var(--body)] mt-0.5">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <EditorialLink href="/about">About the academy</EditorialLink>
              </div>
            </div>

            {/* Overlapping Main Academy Photo + Differential-Parallax Archival Polaroid */}
            <div className="lg:col-span-6">
              <div className="relative pl-6 pb-8 sm:pl-14 sm:pb-10">
                <ParallaxPhoto
                  src="/images/generated/about-mission-clean.jpg"
                  alt="DIVERTEK Academy collaborative lab classroom in Ottawa"
                  className="aspect-[4/5] w-full"
                  strength={24}
                />
                <ParallaxOffset
                  distance={28}
                  className="absolute left-0 bottom-0 w-[44%] max-w-[240px]"
                >
                  <Reveal delay={300}>
                    <div className="bg-white p-2 sm:p-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.16)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-1 hover:scale-[1.03]">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src="/images/ref/bXkPd9WqDAOeF77gwNexDP5QM.jpeg"
                          alt="Early DIVERTEK cohort workshop session in Ottawa"
                          className="h-full w-full object-cover sepia-[22%] contrast-[96%]"
                        />
                      </div>
                    </div>
                  </Reveal>
                </ParallaxOffset>
              </div>
              <p className="type-caption mt-4 max-w-[500px]">
                Our Ottawa classroom today, alongside an early workshop cohort where hands-on IT mentorship began in 2022.
              </p>
            </div>
          </div>

          {/* 4-Column Count-Up Stats Strip (Verbatim Seraia 1600ms cubic ease-out, threshold 0.35) */}
          <div className="mt-16 md:mt-24 border-y border-[var(--line)] py-10 md:py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
              {ACADEMY_STATS.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-[38px] sm:text-[46px] leading-none tracking-[-0.02em] text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    <CountUpNumber target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="type-small mt-2.5 text-[var(--muted)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROGRAMS ASYMMETRIC GRID (Verbatim Seraia Dual-Image Crossfade) */}
      <section className="pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-14">
            <SplitHeading
              text="Four career-ready certification tracks"
              as="h2"
              className="type-h2 max-w-[600px]"
            />
            <EditorialButton href="/programs" variant="ghost" className="self-start sm:self-auto">
              All programs
            </EditorialButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-stretch">
            <div className="lg:col-span-6">
              <Reveal className="h-full">
                <ProgramCard
                  program={tallProgram}
                  hoverImage={programHoverPairs[0].dark}
                  hoverImageLight={programHoverPairs[0].light}
                  featuredTall
                />
              </Reveal>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              {gridPrograms.map((program, idx) => (
                <Reveal key={program.id} delay={idx * 65}>
                  <ProgramCard
                    program={program}
                    hoverImage={programHoverPairs[idx + 1].dark}
                    hoverImageLight={programHoverPairs[idx + 1].light}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOUR FULL-VIEWPORT STORY SCROLL PANELS (Verbatim Seraia Curtain-Wipe Lock) */}
      <section aria-label="Academy pillars" className="relative">
        {FOUR_ACADEMY_PILLARS.map((panel) => (
          <StickyPillarPanel
            key={panel.id}
            image={panel.image}
            imageDark={panel.imageDark}
            alt={`${panel.prefix} ${panel.title} at DIVERTEK Academy`}
          >
            <div className="mx-auto max-w-[680px] flex flex-col items-center">
              <span className="type-pillar-prefix">{panel.prefix}</span>
              <h2 className="type-pillar-display">{panel.title}</h2>
              <div
                className="my-7 h-14 sm:h-16 w-[1px] bg-[var(--ink)]/70"
                aria-hidden="true"
              />
              <p className="type-lead max-w-[540px] text-[var(--ink)]">
                {panel.description}
              </p>
              <div className="mt-7">
                <EditorialLink
                  href={panel.href}
                  className="link-editorial--pillar"
                >
                  {panel.linkLabel}
                </EditorialLink>
              </div>
            </div>
          </StickyPillarPanel>
        ))}
      </section>

      {/* 6. STUDENT BENEFITS GRID (Animated Top Hairline Sweep on Hover) */}
      <section className="relative z-20 bg-[var(--stone)] py-24 md:py-36">
        <div className="container-editorial">
          <SplitHeading
            text="Everything included with your cohort"
            as="h2"
            className="type-h2 max-w-[580px]"
          />

          <Reveal>
            <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {STUDENT_PERKS.map((perk) => (
                <div key={perk.title} className="benefit-cell">
                  <PerkIcon kind={perk.icon} />
                  <h3 className="type-h4 mt-5 text-[var(--ink)]">{perk.title}</h3>
                  <p className="type-small mt-2.5 text-[var(--body)]">
                    {perk.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FULL-WIDTH PARALLAX PHOTO & VERBATIM CHAR-BY-CHAR SCROLL-SCRUBBED QUOTE */}
      <section className="relative z-20 bg-[var(--paper)] py-24 md:py-36">
        <div className="container-editorial">
          <Reveal>
            <ParallaxPhoto
              src="/images/generated/light/endpoint-security-light.jpg"
              srcDark="/images/generated/cyber-threat-clean.jpg"
              alt="DIVERTEK cybersecurity lab workspace and network analytics station"
              className="aspect-[16/9] w-full"
              strength={36}
            />
          </Reveal>

          <div className="mt-12 md:mt-16 max-w-[1040px]">
            <ScrollScrubQuote
              text="Founded in Ottawa in 2022 to close the diversity gap in technology. Practical labs, bilingual mentorship, and global certifications designed for real careers — no matter where you start."
              className="type-quote text-[var(--ink)]"
            />

            <Reveal>
              <div className="mt-8 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="type-caption">
                  In-class, live online, self-paced, and blended cohorts across Ottawa and Canada.
                </p>
                <EditorialLink href="/about">Read our story</EditorialLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. 50/50 FULL-BLEED SPOTLIGHT — COHORT SCHEDULE & FORMATS */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <ParallaxPhoto
            src={SITE_IMAGES.programsHero}
            alt="DIVERTEK student wearing headset in modern Ottawa tech support lab"
            className="aspect-[4/4] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[680px]"
            imgClassName="object-top"
            strength={34}
          />

          <div className="flex items-center px-5 py-14 sm:px-10 lg:px-16 xl:px-24">
            <div className="max-w-[520px] w-full">
              <SplitHeading
                text="Training structured around your life"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Choose a flexible schedule that fits your life — evenings, weekends, or full-time. Every program blends live instruction with structured labs and affordable monthly tuition plans so career change is possible for everyone."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-6 text-[var(--body)]"
              />

              <Reveal>
                <dl className="mt-10 border-t border-[var(--line)]">
                  {SCHEDULE_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-4 text-[15px]"
                    >
                      <dt className="text-[var(--muted)]">{row.label}</dt>
                      <dd className="text-[var(--ink)] font-medium sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-9">
                  <EditorialButton href="/programs" variant="ghost">
                    Full syllabus &amp; dates
                  </EditorialButton>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE 10-MODULE CURRICULUM LIST (Verbatim Seraia 70ms Stagger & Floating Card) */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SplitHeading
              text="Ten hands-on modules, start to finish"
              as="h2"
              className="type-h2 max-w-[620px]"
            />
            <EditorialButton
              href="/programs"
              variant="ghost"
              className="self-start sm:self-auto"
            >
              Explore curriculum
            </EditorialButton>
          </div>

          <TracksHoverList items={HOME_CURRICULUM_CARDS} />
        </div>
      </section>

      {/* 10. GLOBAL PARTNERS 60/40 SPLIT */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {PARTNERS.map((partner, idx) => (
                <Reveal key={partner.name} delay={idx * 55}>
                  <div className="h-[120px] border border-[var(--line)] bg-white flex items-center justify-center p-6 transition-colors duration-350 hover:border-[var(--ink)]">
                    <img
                      src={partner.src}
                      alt={partner.name}
                      className={`${partner.className} max-w-full object-contain`}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="lg:col-span-5">
              <SplitHeading
                text="Backed by global tech leaders"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Your training is backed by partnerships with Cisco Networking Academy, CompTIA, Fortinet, Dell, Avaya, and Microsoft — the same companies shaping the future of IT."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-6 text-[var(--body)]"
              />
              <Reveal delay={120}>
                <p className="type-body mt-4 text-[var(--body)]">
                  This means you don’t just learn theory: you gain hands-on experience, industry-recognized certifications, and career skills employers trust worldwide.
                </p>
              </Reveal>
              <div className="mt-8">
                <EditorialButton href="/about" variant="ghost">
                  Meet our partners
                </EditorialButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. GRADUATE VOICES GRID + INFINITE TESTIMONIAL TICKER */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-[560px]">
              <SplitHeading
                text="From first step to first tech job"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="See how DIVERTEK graduates transformed their skills into thriving Tech careers. Real stories, real impact, real results."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-4 text-[var(--body)]"
              />
            </div>
            <div className="md:text-right">
              <div className="inline-flex items-center gap-2">
                <div
                  className="flex items-center gap-0.5 text-[var(--ink)]"
                  aria-label="5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" strokeWidth={1.2} />
                  ))}
                </div>
                <span
                  className="text-[22px] leading-none text-[var(--ink)]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Verified
                </span>
              </div>
              <p className="type-caption mt-1.5">
                Stories from DIVERTEK Ottawa graduates
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-9 lg:gap-11">
            {featuredReviews.map((review, idx) => (
              <Reveal
                key={review.name}
                delay={idx * 70}
                className={
                  idx < 3
                    ? "lg:col-span-2"
                    : idx === 3
                      ? "lg:col-span-3"
                      : "md:col-span-2 lg:col-span-3"
                }
              >
                <article className="benefit-cell flex flex-col h-full">
                  <div className="flex items-center gap-0.5 text-[var(--ink)]" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={1.2} />
                    ))}
                  </div>
                  <p className="type-h4 mt-5 text-[var(--ink)] flex-1">
                    “{review.quote}”
                  </p>
                  <div className="mt-7 flex items-center gap-3.5">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="h-11 w-11 shrink-0 rounded-full object-cover border border-[var(--line-strong)] bg-white"
                    />
                    <div>
                      <p className="text-[15px] font-medium text-[var(--ink)] leading-snug">
                        {review.name}
                      </p>
                      <p className="type-caption">{review.role}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Continuous Graduate Review Marquee (All 5 real graduates!) */}
        <div className="mt-14 border-y border-[var(--line)] py-4">
          <div
            className="marquee-shell marquee-edge-mask"
            style={{ ["--marquee-duration" as string]: "52s" }}
          >
            <div className="marquee-track items-center">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
                  {TESTIMONIALS.map((item) => (
                    <div
                      key={`${dup}-${item.name}`}
                      className="flex items-center gap-3 px-7 border-r border-[var(--line)] text-[14px] whitespace-nowrap"
                    >
                      <span className="text-[var(--ink)] tracking-[1px] text-[12px]">
                        ★★★★★
                      </span>
                      <span className="font-medium text-[var(--ink)]">{item.name}</span>
                      <span className="text-[var(--muted)]">{item.role}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. OTTAWA CAMPUS LOCATION & EMBEDDED MAP */}
      <section className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SplitHeading
                text="In Ottawa, welcoming learners across Canada"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Attend hands-on labs at our Thurston Drive campus in Ottawa or join live online cohorts from anywhere with bilingual mentor support."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-5 text-[var(--body)]"
              />

              <Reveal>
                <dl className="mt-8 border-t border-[var(--line)]">
                  {CAMPUS_INFO_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[var(--line)] py-3.5 text-[14px]"
                    >
                      <dt className="text-[var(--muted)]">{row.label}</dt>
                      <dd className="text-[var(--ink)] font-medium sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  <EditorialButton href="/contact" variant="ghost">
                    Contact campus desk
                  </EditorialButton>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="w-full h-[310px] sm:h-[440px] lg:h-[520px] border border-[var(--line)] bg-[var(--stone)] overflow-hidden">
                  <iframe
                    title="Map showing DIVERTEK Academy at 2100 Thurston drive, suite 33, Ottawa, ON, K1G 4K8"
                    src="https://maps.google.com/maps?q=2100+Thurston+Drive,+Suite+33,+Ottawa,+ON,+K1G+4K8&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="map-editorial h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 13. SPLIT FAQ ACCORDION (All 6 Real DIVERTEK FAQs!) */}
      <section id="faq" className="relative z-20 bg-[var(--paper)] pb-24 md:pb-36 scroll-mt-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SplitHeading
                text="Questions we are asked most"
                as="h2"
                className="type-h2"
              />
              <LineReveal
                text="Your resource for inquiries about our programs, certifications, and support. Anything else, write to us — an Ottawa advisor answers, usually within the hour."
                startDelay={70}
                lineStepMs={50}
                durationMs={550}
                className="type-body mt-5 max-w-[400px] text-[var(--body)]"
              />
              <div className="mt-8">
                <EditorialButton href="/contact" variant="ghost">
                  Ask a question
                </EditorialButton>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <FaqAccordion />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 14. CLOSING FULL-BLEED DUSK CTA WITH PARALLAX + WAAPI CURSOR PHOTO TRAIL */}
      <div className="relative z-20">
        <CampusCtaBanner
          heading="Come and build your career."
          body="Join our bilingual Ottawa cohorts for practical labs, globally recognized certifications, and 1-on-1 career coaching."
          primaryLabel="Book a call today"
          secondaryLabel="See programs"
        />
      </div>

      {/* 15. GRADUATE COHORT GALLERY MARQUEE (All 7 Real DIVERTEK Photos!) */}
      <section className="relative z-20 bg-[var(--paper)] py-20 md:py-28">
        <div className="container-editorial mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <SplitHeading text="Inside the academy" as="h2" className="type-h2" />
              <p className="type-small mt-3 max-w-[520px] text-[var(--body)]">
                Cohorts, lab workshops, and graduates taking their first steps into cybersecurity and IT roles across Canada.
              </p>
            </div>
            <a
              href={BRAND.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial self-start sm:self-auto"
            >
              <span>@diverteksolutions</span>
              <span className="link-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="marquee-shell" style={{ ["--marquee-duration" as string]: "56s" }}>
          <div className="marquee-track items-center gap-4 pr-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-4" aria-hidden={dup === 1}>
                {GRADUATE_GALLERY.map((photo) => (
                  <a
                    key={`${dup}-${photo.src}`}
                    href={BRAND.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group card-photo-frame block h-[220px] w-[220px] sm:h-[290px] sm:w-[290px] shrink-0"
                  >
                    <img
                      src={photo.src}
                      alt={dup === 0 ? photo.alt : ""}
                      className="card-photo-media object-top"
                    />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
