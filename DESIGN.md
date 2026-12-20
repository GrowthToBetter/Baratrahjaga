# DESIGN.md — Jean Richnerd Rantabaratrahjaga Portfolio

## Design Read
Reading this as: personal software engineering portfolio for technical recruiters, engineering leads, and freelance clients, in a Museum Folio / Chiaroscuro Modern Renaissance style, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

## Identity & Character
- **Owner**: Jean Richnerd Rantabaratrahjaga (`Baratrahjaga`), Full-Stack Developer, DevOps Engineer, and Web Project Manager based in Malang, Indonesia.
- **Core Concept**: Pair the crisp, alternating light/dark editorial precision and structural clarity inspired by `sndyy.id` with **Renaissance architectural framing** (chiaroscuro surface contrast, double-hairline gallery plates, mitered corner ticks, Roman numeral chapter foliation, classical display serif paired with modern neo-grotesque sans).
- **Performance Discipline**: All Renaissance framing is built in pure CSS (`1px` borders, `outline`, `::before`/`::after` corner ticks, hairline rules) with zero bitmap frame overlays, zero heavy WebGL/canvas shaders, and zero unnecessary client-side animation libraries on initial load.

## Palette (2 core neutrals + 1 adaptive accent)
All foreground/background pairs are verified via `antislop-human/contrast-check.py` to meet WCAG AA (4.5:1 normal text, 3.0:1 large text and interactive borders).

- **Light Surface (Parchment Folio)**:
  - Canvas: `#F4F0E8`
  - Secondary surface: `#EAE4D8`
  - Primary ink: `#141311` (16.34:1)
  - Secondary ink: `#57524A` (6.82:1)
  - Accent ink / interactive highlight: `#75551A` (Burnished Gold, 6.02:1)
  - Interactive border: `#8A6623` (4.61:1) and `#141311` hairline rules (`rgba(20, 19, 17, 0.22)` decorative, `#6E685E` interactive controls >= 3:1)
- **Dark Surface (Obsidian Chiaroscuro)**:
  - Canvas: `#141311`
  - Elevated surface: `#1D1B18`
  - Primary ink: `#F4F0E8` (16.34:1)
  - Secondary ink: `#B5AEA2` (8.44:1)
  - Accent ink / interactive highlight: `#D4AF6A` (Antique Gold, 8.97:1)
  - Hairline rules: `rgba(244, 240, 232, 0.22)` decorative, `#9C9488` interactive borders

## Typography
Loaded via `next/font/google` (`display: "swap"`) for zero layout shift and minimal network cost:
- **Display (`--font-display`)**: `Cormorant Garamond` (weights 400, 500, 600, 700, italic 400/600). Chosen for its Venetian/Renaissance high-contrast serif proportions that give headlines and Roman numeral indices (`I`, `II`, `III`, `IV`, `V`) genuine classical authority without bloating weight.
- **Body & UI (`--font-sans`)**: `Plus Jakarta Sans` (weights 400, 500, 600, 700). Chosen for modern Indonesian engineering clarity, clean tabular numerals, and strong legibility at 14px to 18px alongside classical serif display type.

## Identity Motif & Framing Language
- **Renaissance Double-Hairline Gallery Frame (`.folio-frame`)**: Crisp `0px` corners with an outer hairline border, an inset inner frame line, and four pure-CSS architectural corner ticks (`12px` L-brackets with optional diamond miter dots) framing key visual plates (portrait, active craft preview, selected project plates, certificate viewer).
- **Roman Foliation**: Sections are indexed as `I` (Profile), `II` (Craft), `III` (Works), `IV` (Chronicle), `V` (Credentials), giving the portfolio an unmistakable curated-catalog rhythm distinct from standard numeric templates.
- **Chiaroscuro Alternation**: Light Parchment (Hero) -> Dark Obsidian (Profile) -> Light Parchment (Craft Accordion) -> Alternating Obsidian/Parchment Selected Works Gallery -> Dark Obsidian (Chronicle, Awards & Verified Credentials) -> Obsidian Colophon / Footer.

## Motion & Interactivity (MOTION 2)
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (smooth editorial settle), strictly respecting `prefers-reduced-motion: reduce`.
- **Interactive Role Switcher in Hero**: Clickable / keyboard-operable discipline cycling (`Full-Stack` / `DevOps` / `AI Systems`) with smooth opacity and gold underline reveal.
- **Craft Accordion (`#craft`)**: Keyboard-accessible expandable discipline rows showing real architecture details, verified stack tags, and an architectural preview plate.
- **Selected Works Filter + Gallery (`#works`)**: Real category filtering (All / Commercial & SaaS / Institutional / AI & NLP) plus expandable detail inspection and direct links to live production deployments (and seamless merging of Prisma-managed projects when present).
- **Sticky Chronicle Index (`#chronicle`)**: Updates active year/phase (`2024`, `2025`, `2026`, `HONORS`) via lightweight `IntersectionObserver` (zero heavy scroll listeners).
- **Header Navigation**: Clean single-row editorial navigation (`I Profile`, `II Craft`, `III Works`, `IV Chronicle`, `Archive` -> `/certificates`, plus `Contact` CTA), collapsing to a labeled `Menu` full-screen drawer on mobile (`>= 44px` tap targets, Escape to close).

## Content & Evidence Policy (R-17, R-18, R-36, R-38)
- Every project, date, metric (`1,500+ students and staff` on PILKETOS, `500+ concurrent users` on MAN 2 CBT, `5+ software development projects` at Mokletdev METIC), certification link (Dicoding, BNSP, HKI DJKI, Certiport Credly), and award (BSN Gold Medal 2025, 1st Place Axioo & Intel 2025, 3rd Place LKSN Web Technology Malang 2026, International Standard Olympiad South Korea 2025) comes directly from the user's verified CV and supporting documents.
- Zero fabricated testimonials, zero invented metrics, zero em dashes (`—`), zero AI buzzwords.
