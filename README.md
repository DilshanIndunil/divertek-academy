# DIVERTEK Academy — Cybersecurity Training & IT Careers

Editorial redesign of `https://divertek.ca/` crafted with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Bun** — featuring full Light & Dark themes, bespoke scroll choreography, and **100% parity** with DIVERTEK's real Ottawa programs, team bios, partner logos, 5 graduate testimonials, 6 FAQs, contact details, and legal policies.

## Highlights
- **Dual Light & Dark Editorial System:** Warm alabaster (`#faf8f4` / `#f0ece4` / `#9a7448`) and deep obsidian (`#131110` / `#1b1816` / `#c59b68`) themes with pre-paint anti-FOUC initialization, theme-aware photography swaps, and dark-tuned Ottawa Google Map.
- **Typography:** `Sentient` + `Cormorant Garamond` display serif paired with `Albert Sans` body copy.
- **Authentic DIVERTEK Assets:** Custom Ottawa cybersecurity lab hero (`16:9` desktop + `3:4` mobile), dusk campus CTA banner, 10 Light/Dark curriculum image pairs, partner logos (Cisco, Dell, CompTIA, Avaya, Fortinet, Microsoft), founder portraits (Omar Elmi & Hamza Abdi), and graduate gallery photos.
- **Motion & Interaction System:**
  - Custom smooth-scroll wheel engine (`lerp: 0.07`, `wheelMultiplier: 0.8`) with touch interrupt safety
  - 4-state morphing frosted glass navbar (`hero` / `top` / `solid` / `hidden`) + lockstep sticky `/programs` filter bar
  - Viewport-locked `StickyPillarPanel` curtain wipes and zero-rerender DOM `ScrollScrubQuote`
  - Word/line reveal cascades, differential parallax collage, dual-image hover crossfades, and on-demand spring-lerped `TracksHoverList` preview card
  - Full keyboard `:focus-visible` parity, `40px+` mobile tap targets, and `prefers-reduced-motion` support

## Routes
- `/` — Home (Hero, Skills Marquee, Academy Intro, 4 Programs, 4 Pillars, Benefits, Quote, Schedule, 10-Module List, Partners, All 5 Graduate Testimonials, Map, 6 FAQs, Gallery)
- `/about` — Mission, Founders (Omar Elmi & Hamza Abdi), Partners
- `/programs` — 4 Career Tracks & Interactive Module Syllabus Explorer (173+ Labs)
- `/contact` — Inquiry Form, Advising Booking, Why DIVERTEK & Ottawa Map
- `/terms-of-service`, `/privacy-policy`, `/cookie-policy`

## Local Development
```bash
bun install
bun run dev
```
Open `http://localhost:3109`.

## Production Build
```bash
bun x tsc --noEmit
bun run lint
bun run build
bun run start
```
