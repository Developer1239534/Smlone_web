# SMLONE Official Landing Page

Single-page official website for **SMLONE** — *Making You, Better You* (`SKILL · MANNER · LIFE`).

## Tech Stack

- **Framework:** Next.js (App Router, Single-Page Architecture)
- **Language:** TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 + SMLONE Brand Design Tokens (`#233245`, `#ffc700`, `#f0f0f0`, `#b12f17`, `#ffffff`)
- **Typography:** `MADE Tommy` (`public/fonts/MadeTommy-*.otf`) & `Plus Jakarta Sans`
- **Icons & Motion:** Lucide React, Official WhatsApp SVG (`WhatsAppIcon`), GSAP + ScrollTrigger (scrollytelling), & Framer Motion (UI state transitions)
- **UI Primitives:** CVA-compatible `Button` & modular components (`clsx`, `tailwind-merge`)

## Single-Page Structure

The website renders as **one continuous landing page (`/`)** divided into five anchor-linked sections with sticky scroll-spy navigation (`#home`, `#about`, `#programs`, `#branches`, `#faq`):

```text
SMLONE/
├── docs/
│   ├── PRD.md                       # Historical PRD baseline
│   ├── UI-UX-SPECIFICATION.md       # Single-page editorial UI/UX & section spec
│   ├── SITEMAP-USER-FLOW.md         # Single-page anchor map & conversion flows
│   ├── DESIGN-SYSTEM.md             # SMLONE Brand Identity & Design Tokens
│   ├── TECHNICAL-SPECIFICATION.md   # Next.js single-page SEO, performance & security
│   ├── CONTENT-STRUCTURE.md         # Static TypeScript data contracts (src/data/)
│   └── TESTING-PLAN.md              # Responsive, smooth-scroll & QA checklist
├── public/
│   ├── fonts/                       # Official MADE Tommy font weights
│   ├── icons/                       # Pure white favicons (.png & .ico)
│   ├── images/                      # Official SMLONE building & program/activity assets
│   └── logos/                       # Full-color & pure white SMLONE logos
├── src/
│   ├── app/                         # Root layout, single root page (/), icon.png, sitemap.ts, robots.ts
│   ├── views/                       # LandingPage.tsx orchestrating #home..#faq
│   ├── sections/                    # HomeSection, AboutSection, ProgramsSection, BranchesSection, FAQSection
│   ├── components/                  # Navbar, Footer, Logo, storytelling/*, SectionHeading, FAQAccordion, ui/*
│   ├── hooks/                       # useStorytelling.ts (GSAP + ScrollTrigger responsive context)
│   ├── styles/                      # storytelling.css (scroll progress & reduced-motion utilities)
│   ├── data/                        # company.ts, programs.ts, branches.ts, faqs.ts
│   └── lib/                         # constants.ts, metadata.ts, useActiveSection.ts, useMediaQuery.ts, utils.ts
├── package.json
└── README.md
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment (optional)**
   Set `NEXT_PUBLIC_SITE_URL` if deploying under a staging/custom origin (defaults to `https://www.smlone.com`).

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Type-check & build production bundle**
   ```bash
   npx tsc --noEmit && npm run build
   ```

## Documentation

Product, design, technical, content, and QA specifications are located in [`docs/`](./docs/UI-UX-SPECIFICATION.md).
