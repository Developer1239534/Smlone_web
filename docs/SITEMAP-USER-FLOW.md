# SITEMAP & USER FLOW — SMLONE Official Landing Page

**Versi Dokumen:** 2.0.0 (Single-Page Architecture)  
**Basis:** `SMLONE — Single Page Landing Website`

---

## 1. Sitemap Arsitektur Halaman

Website SMLONE terdiri atas **satu halaman landing utama (`/`)** dengan lima anchor section berurutan:

```text
/ (Single Landing Page — src/views/LandingPage.tsx)
├── #home      # Hero Editorial, Pilar SKILL · MANNER · LIFE, CTA WhatsApp & Explore Programs
├── #about     # Tentang SMLONE, Visi & Misi, Founders, Metode Pembelajaran
├── #programs  # Core & Orator, Professional, Corporate + Detail Kurikulum Expandable Inline
├── #branches  # SMLONE Timor, SMLONE Cemara Asri, SMLONE Tritura (Interaktif tanpa sub-route)
└── #faq       # 8 Kategori FAQ, Live Search, Accordion & Official Consultation Banner
```

### Technical SEO Routes
- `/` — Halaman tunggal pre-rendered dengan metadata OpenGraph, Twitter Card, serta `EducationalOrganization` & `FAQPage` JSON-LD.
- `/icon.png` — App icon putih transparan (`src/app/icon.png`).
- `/sitemap.xml` — Dihasilkan otomatis oleh `src/app/sitemap.ts` untuk root URL (`https://www.smlone.com`).
- `/robots.txt` — Dihasilkan otomatis oleh `src/app/robots.ts`.

---

## 2. User Flow Utama

### Flow 1 — Pengunjung Menjelajah Profil & Program Hingga Mendaftar
```text
[Buka / (#home)]
      │
      ├──► Klik CTA "Contact Us" / Navbar "Contact Us" ──► [WhatsApp CS 0811 6505 815]
      │
      └──► Klik "Explore Programs" / Scroll Smooth ke #programs
                  │
                  ▼
       [Pilih Kategori / Expand Detail Program]
                  │
                  ▼
       [Lihat Tujuan, Target & Metode] ──► [Klik CTA WhatsApp Ter-prefill Program]
```

### Flow 2 — Mencari Cabang Medan & Memverifikasi Lokasi
```text
[Navbar "Branches" ──► Smooth scroll ke #branches]
                  │
                  ▼
   [Pilih Cabang: Timor / Cemara Asri / Tritura]
                  │
        ┌─────────┴──────────┐
        ▼                    ▼
 [Buka Google Maps]   [Hubungi via WhatsApp CS]
 (Khusus alamat terverifikasi)
```

### Flow 3 — Mencari Jawaban Mandiri di FAQ Section
```text
[Navbar "FAQ" ──► Smooth scroll ke #faq]
                  │
     ┌────────────┼────────────┐
     ▼            ▼            ▼
[Filter 8]  [Ketik Keyword]  [Klik Accordion]
[Kategori]                   [Baca Jawaban]
                  │
                  ▼
   (Masih ingin berkonsultasi?)
                  │
                  ▼
  [Kartu CS / Banner Penutup ──► wa.me/628116505815]
```
