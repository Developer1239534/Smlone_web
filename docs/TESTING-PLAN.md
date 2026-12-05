# TESTING PLAN — SMLONE Official Landing Page

**Versi Dokumen:** 2.0.0 (Single-Page Architecture)  
**Basis:** `SMLONE — Single Page Landing Website`, Responsive Excellence & Smooth Motion Standards

---

## 1. Tujuan Pengujian

Memastikan single-page landing website SMLONE (`/`) berjalan mulus dari `#home` hingga `<footer>` pada berbagai perangkat, tanpa bug tata letak, tanpa broken link/route, dan selaras penuh dengan Brand Identity Guidelines SMLONE.

---

## 2. Pengujian Fungsional Single-Page

| Area | Skenario Uji | Kriteria Lulus |
| :--- | :--- | :--- |
| **Scrollytelling GSAP** | Scroll turun & naik melintasi `#home` → `#about` (Pinned Chapter Rail) → `#programs` → `#branches` → `#faq` | Scroll turun menjalankan animasi maju, scroll naik mengembalikan progres (`scrub`), pin di desktop halus tanpa mengunci scroll, otomatis unpin di mobile/tablet |
| **Navbar & Scroll-Spy** | Klik 5 menu (`Home`, `About`, `Programs`, `Branches`, `FAQ`) & `Contact Us` di desktop maupun mobile drawer | Smooth scroll menuju `#home..#faq` tanpa page reload, offset aman di bawah sticky navbar, indikator aktif mengikuti posisi scroll |
| **Home Section (`#home`)** | Cek eyebrow `MAKING YOU BETTER YOU`, headline `Becoming Confident And Competent`, kolase 4 foto resmi kegiatan SMLONE, dan 2 CTA | Tampil langsung tanpa menunggu scroll, keempat foto ter-load tanpa overlap wajah maupun overflow, WhatsApp button membawa `WhatsAppIcon`, tombol sekunder scroll ke `#programs` |
| **About Section (`#about`)** | Cek Visi, Misi, profil 3 Founders (Lisa Zhang, Steven Guntur, Mashuri Ngadijaya), dan nilai metode belajar | Tata letak editorial asimetris bersih tanpa overlap |
| **Programs Section (`#programs`)** | Klik expandable detail di program (`Core & Orator`, `Professional`, `Corporate`) & tombol Daftar via WhatsApp | Accordion/detail kurikulum terbuka halus; WhatsApp ter-prefill nama program terkait |
| **Branches Section (`#branches`)** | Beralih antar `SMLONE Timor`, `SMLONE Cemara Asri`, dan `SMLONE Tritura` | `Timor` menampilkan foto & alamat terverifikasi + Maps; `Cemara Asri` & `Tritura` menampilkan status jujur tanpa alamat/foto palsu |
| **FAQ Section (`#faq`)** | Pilih 8 filter kategori, ketik pencarian keyword, buka/tutup accordion, klik banner WhatsApp | Filter akurat, empty state memiliki tombol reset, accordion halus, CTA WhatsApp terbuka benar |
| **Branding & Scrollbar** | Periksa tab icon browser dan scrollbar | Favicon putih transparan (`src/app/icon.png`), scrollbar custom pill halus tanpa track abu-abu klasik |

---

## 3. Pengujian Responsif & Performa

### Viewport Matrix (`320px` – `1920px`)
- Mobile (`320×568`, `360×800`, `375×812`, `390×844`, `430×932`)
- Tablet (`768×1024`, `1024×768`)
- Desktop (`1280×800`, `1440×900`, `1920×1080`)
- Kriteria: Nol horizontal overflow (`overflow-x: clip`), touch target minimum `44×44px`, font fluid `clamp()`, serta aman di mode `prefers-reduced-motion: reduce`.

### Build & SEO Checks
- `npx tsc --noEmit` lulus dengan `0` error.
- `npm run build` hanya menghasilkan route `/` (ditambah `/_not-found`, `/icon.png`, `/robots.txt`, `/sitemap.xml`), tanpa route `/about`, `/programs`, `/branches`, `/faq`, atau `/LandingPage`.
- Metadata (`title`, `description`, `openGraph`), JSON-LD `EducationalOrganization` & `FAQPage` valid.
