# TECHNICAL SPECIFICATION — SMLONE Official Landing Page

**Versi Dokumen:** 2.0.0 (Single-Page Architecture)  
**Basis:** `SMLONE — Single Page Landing Website`

---

## 1. Tech Stack

| Layer | Teknologi | Keterangan |
| :--- | :--- | :--- |
| Framework | Next.js 16 (App Router) | Static pre-rendering (`/`) + Metadata API + JSON-LD |
| Bahasa | TypeScript (`strict`) | Type-safe static data & UI props |
| Styling | Tailwind CSS v4 | Utility-first + CSS design tokens + responsive `clamp()` |
| UI Primitives | CVA + `clsx` + `tailwind-merge` | Modular `Button` & custom SVG `WhatsAppIcon` |
| Ikon | `lucide-react` | Ikon vektor ringan konsisten |
| Animasi | `gsap` + `ScrollTrigger` & `framer-motion` | GSAP ScrollTrigger scrollytelling (`scrub`, responsive pinning, `gsap.matchMedia()`) & discrete UI state transitions |
| Optimasi Gambar | `next/image` | WebP/AVIF, explicit dimensions / matching container ratios |
| Optimasi Font | `next/font/local` + `next/font/google` | Self-hosted `MADE Tommy` + Google Font `Plus Jakarta Sans` |

---

## 2. Arsitektur Single-Page (`LandingPage`)

- **Tidak ada** sub-halaman/route terpisah untuk `About`, `Programs`, `Branches`, `FAQ`, `Contact`, ataupun backend/CMS/database.
- Satu halaman root (`src/app/page.tsx`) me-render `LandingPage` (`src/views/LandingPage.tsx`) yang menyusun:
  1. `<HomeSection />` (`#home`)
  2. `<AboutSection />` (`#about`)
  3. `<ProgramsSection />` (`#programs`)
  4. `<BranchesSection />` (`#branches`)
  5. `<FAQSection />` (`#faq`)
- Smooth anchor scroll diatur oleh `html { scroll-behavior: smooth; scroll-padding-top: 100px; }` dan helper `scrollToSection(id)` + `useActiveSection` (`IntersectionObserver`) di `src/lib/useActiveSection.ts`.

---

## 3. Struktur Direktori Proyek

```text
SMLONE/
├── docs/                            # Dokumentasi spesifikasi & brand guidelines
├── public/
│   ├── fonts/                       # MadeTommy-{Light,Regular,Medium,Bold,ExtraBold}.otf
│   ├── icons/                       # favicon-white.png & favicon.ico
│   ├── images/                      # Foto resmi gedung & aktivitas/program SMLONE
│   └── logos/                       # logo-smlone-full-color.png & logo-smlone-white.png
├── src/
│   ├── app/
│   │   ├── globals.css              # Design tokens, pill scrollbar, reduced motion, typography helpers
│   │   ├── icon.png                 # Browser tab favicon putih transparan
│   │   ├── layout.tsx               # Fonts, Organization JSON-LD, MotionProvider, Navbar, Footer
│   │   ├── page.tsx                 # Root route (/) + FAQPage JSON-LD + LandingPage
│   │   ├── robots.ts                # /robots.txt generator
│   │   └── sitemap.ts               # /sitemap.xml single root entry generator
│   ├── views/
│   │   └── LandingPage.tsx          # Orkestrasi 5 section utama
│   ├── sections/
│   │   ├── HomeSection.tsx          # #home hero & pilar brand
│   │   ├── AboutSection.tsx         # #about profil, visi misi, founders, metode
│   │   ├── ProgramsSection.tsx      # #programs editorial layout & expandable curriculum
│   │   ├── BranchesSection.tsx      # #branches interaktif cabang Medan
│   │   └── FAQSection.tsx           # #faq filter kategori, search, accordion & WhatsApp CTA
│   ├── components/
│   │   ├── storytelling/            # StorytellingContainer, StoryScene, StoryOurApproach (GSAP pin & scrub)
│   │   ├── ui/                      # button.tsx, WhatsAppIcon.tsx
│   │   ├── FAQAccordion.tsx         # Accessible accordion dengan Framer Motion
│   │   ├── Footer.tsx               # Anchor footer, CS contact & sosial media resmi
│   │   ├── Logo.tsx                 # Full-color & pure-white logo renderer
│   │   ├── Navbar.tsx               # 5-item sticky anchor navbar + scroll-spy + WhatsApp CTA
│   │   ├── ScrollReveal.tsx         # MotionProvider & EASE_SMOOTH UI transition tokens
│   │   └── SectionHeading.tsx       # Standardized editorial heading block
│   ├── hooks/
│   │   └── useStorytelling.ts       # GSAP + ScrollTrigger context, matchMedia & debounced refresh
│   ├── styles/
│   │   └── storytelling.css         # Story progress bar, chapter styling & reduced-motion overrides
│   ├── data/
│   │   ├── branches.ts              # 3 cabang Medan dengan verifikasi alamat jujur
│   │   ├── company.ts               # Profil resmi, Visi, Misi, Founders, Nilai
│   │   ├── faqs.ts                  # 8 kategori FAQ
│   │   └── programs.ts              # Core & Orator, Professional, Corporate
│   └── lib/
│       ├── constants.ts             # NAV_LINKS (#home..#faq), SITE_CONFIG, buildWhatsAppUrl
│       ├── metadata.ts              # createPageMetadata
│       ├── useActiveSection.ts      # IntersectionObserver scroll-spy & smooth scroll helper
│       ├── useMediaQuery.ts         # Responsive breakpoint helper
│       └── utils.ts                 # Tailwind class merge helper (cn)
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 4. Performance, Responsivitas & Keamanan

- Seluruh section memakai `min-w-0` di dalam grid/flex dan wrapper `overflow-x: clip` agar tidak terjadi horizontal overflow di layar sempit (`320px`).
- Seluruh tautan eksternal (`wa.me`, Google Maps, Instagram/TikTok/YouTube/Facebook/LinkedIn) menggunakan `target="_blank" rel="noopener noreferrer"`.
- Zero frontend secrets: seluruh tautan dan informasi publik berasal dari konfigurasi statis di `src/lib/constants.ts` dan `src/data/`.
