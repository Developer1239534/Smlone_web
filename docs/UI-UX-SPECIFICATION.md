# SMLONE — Single Page Landing Website
## UI/UX Design & Frontend Development Specification

**Version:** 5.0 (Single-Page Landing Architecture)  
**Project:** SMLONE Official Website  
**Design Direction:** Premium Editorial · Modern Grid · Image-led Experience · Smooth Scroll Navigation

---

# 1. PROJECT VISION

Website resmi **SMLONE** dibangun sebagai **single-page landing website** modern dengan standar desain perusahaan pendidikan profesional.

Seluruh pengalaman pengunjung berada dalam satu halaman utama (`/`) yang mengalir berurutan dalam lima section tanpa perpindahan halaman atau reload:

1. `#home` — Hero, pilar `SKILL · MANNER · LIFE`, CTA utama WhatsApp & eksplorasi program
2. `#about` — Identitas brand, Visi & Misi resmi, Founders (Certified Training Experts), nilai, serta metode belajar personal & holistik
3. `#programs` — 3 kategori program (`CORE/ORATOR`, `PROFESSIONAL`, `CORPORATE`) dalam layout editorial dengan detail kurikulum expandable inline
4. `#branches` — Eksplorasi cabang resmi SMLONE di Medan (`SMLONE Timor`, `SMLONE Cemara Asri`, `SMLONE Tritura`) dengan alamat terverifikasi, jam operasional, Maps, dan WhatsApp CS
5. `#faq` — Pusat tanya jawab 8 kategori, kolom pencarian real-time, accordion halus, kartu dukungan CS (`0811 6505 815`), dan banner konsultasi penutup

**Prinsip utama:**
- Satu halaman utuh (`/`) tanpa route terpisah untuk menu navigasi.
- Seluruh teks terbaca jelas di berbagai viewport (`320px–1920px`).
- Seluruh gambar tampil utuh sesuai rasio aslinya (tanpa crop wajah/teks poster).
- Tidak ada elemen bertumpuk, horizontal scroll tak disengaja, atau touch target di bawah `44×44px`.

---

# 2. NAVIGATION & SCROLL-SPY

Navbar memiliki tepat **5 menu section** ditambah logo resmi di kiri dan tombol **Contact Us** (`WhatsAppIcon`) di kanan:

| Menu | Target Anchor | Perilaku |
|---|---|---|
| Home | `#home` | Smooth scroll + active indicator |
| About | `#about` | Smooth scroll + active indicator |
| Programs | `#programs` | Smooth scroll + active indicator |
| Branches | `#branches` | Smooth scroll + active indicator |
| FAQ | `#faq` | Smooth scroll + active indicator |

Fitur Navbar:
- Sticky header dengan transisi backdrop halus saat scroll (`window.scrollY > 24`) dan kompensasi offset (`scroll-padding-top: 100px`).
- Scroll-spy aktif via `IntersectionObserver` (`useActiveSection`) dengan animated underline `layoutId="nav-active-underline"`.
- Mobile navigation drawer bersih (`useMediaQuery` + backdrop click/Escape close).

---

# 3. VISUAL DESIGN SYSTEM & TYPOGRAPHY

- **Font Family (maksimal 2):** `MADE Tommy` (`font-editorial`, lokal WOFF/OTF) dan `Plus Jakarta Sans` (`font-sans`).
- **Fluid Scale (`clamp()`):**
  - Hero Headline (`.hero-title`): `clamp(2.35rem, 4.6vw, 4.75rem)`
  - Section Title (`.section-title`): `clamp(1.85rem, 3.2vw, 3.25rem)`
  - Body Text (`.body-text`): `clamp(0.95rem, 1.1vw, 1.125rem)`
- **Official Palette:** Deep Navy `#233245`, Brand Accent Yellow `#ffc700`, Accent Red `#b12f17`, Surface `#ffffff`, Soft Surface `#f0f0f0`.
- **Custom Scrollbar & Favicon:** Pill scrollbar bergaya modern di `globals.css` dan pure white favicon (`src/app/icon.png`).

---

# 4. MOTION & ACCESSIBILITY STANDARD

- **GSAP + ScrollTrigger Scrollytelling:** `gsap.matchMedia()` mengatur scrub & transisi antar-scene (`#home` → `#about` → `#programs` → `#branches` → `#faq`), progress track atas, serta pinned narrative rail pada desktop (`≥ 992px`) yang otomatis menjadi aliran vertikal ringan pada tablet dan mobile (`≤ 991px`).
- **GPU & Accessibility:** Animasi berfokus pada `transform`, `opacity`, dan `clip-path`, disertai dukungan penuh `@media (prefers-reduced-motion: reduce)` dan `@media (hover: hover) and (pointer: fine)`.
