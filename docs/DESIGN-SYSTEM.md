# DESIGN SYSTEM — SMLONE Official Landing Page

**Referensi Utama:** Brand Identity Guidelines — SMLONE  
**Versi:** 1.0.0  
**Target Aplikasi:** Website Publik & Materi Digital Resmi SMLONE

---

## 1. Identitas Inti Brand

- **Nama Resmi / Brand:** SMLONE
- **Pilar Utama:** `SKILL` · `MANNER` · `LIFE`
- **Tagline:** *Making You, Better You*
- **Website Resmi:** `www.smlone.com`
- **Customer Service:** `0811 6505 815`
- **Kategori Program Resmi:**
  1. `CORPORATE` (Companies & Businesses)
  2. `CORE/ORATOR` (Pelajar SD 1 – SMA 3)
  3. `PROFESSIONAL` (Adults & Professionals)

### Visi & Misi Resmi (`VISI & MISI SMLONE`)
- **Visi:**
  1. Menjadi sekolah pengembangan karakter dan keahlian terdepan di Indonesia. *(Catatan arsip PDF: "Menjadi sekolah pengembanngan karakter dan jeahlian terdepan di Indonesia".)*
  2. Mewujudkan masyarakat Indonesia yang berkarakter melalui pengayaan diri melalui penajaman keahlian dan kepercayaan diri.
- **Misi:**
  1. Aktif menumbuhkan kepercayaan setiap elemen masyarakat bahwa setiap individu itu unik dan berbeda.
  2. Membimbing setiap individu secara personal dan holistik untuk menemukan jati diri dan mengenal kelebihan masing-masing.
  3. Memaksimalkan talenta setiap individu dan mengajarkan keahlian yang tidak dikuasai sebelumnya.

### The Founders
- **Lisa Zhang, CTE** — Certified Training Expert · Networkpreneur & Entrepreneur · Professional MC & Public Speaking Coach
- **Steven Guntur, CTE** — Certified Training Expert · Cambridge Certified Language Trainer · Trainer Putri Indonesia Sumut 2020
- **Mashuri Ngadijaya, CTE** — Certified Training Expert · Psychology & Marketing Practitioner · Certified NLP Practitioner (CP.NLP)

---

## 2. Sistem Warna (Brand Color System)

Sesuai Brand Identity Guidelines halaman 4 dan 11, SMLONE memiliki **4 tone warna standar** (*Blue, Yellow, White/Off-White, dan Red*).

| Token CSS | Nama Warna | Hex | RGB (`0-255`) | CMYK | Peran di Website | Pasangan Kontras Resmi |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--smlone-navy` | Navy Blue (Primary) | `#233245` | `35, 50, 69` | `87 / 73 / 49 / 47` | Header, teks utama, dark section, navbar CTA sekunder, footer | `#ffc700` atau `#ffffff` |
| `--smlone-yellow` | Brand Yellow (Accent) | `#ffc700` | `255, 199, 0` | `0 / 22 / 100 / 0` | CTA utama (*Register Now*, *Explore Programs*), badge angka, highlight | `#233245` |
| `--smlone-surface` | Off-White / Light Gray | `#f0f0f0` | `240, 240, 240` | `4 / 3 / 3 / 0` | Alternating section surface, subtle cards, background netral | `#233245` |
| `--smlone-red` | Brand Red (Highlight) | `#b12f17` | `177, 47, 23` | `21 / 94 / 100 / 13` | Aksen kategori `PROFESSIONAL`, highlight penting, tagline versi Full-Color | `#ffffff` |
| `--smlone-white` | Pure White | `#ffffff` | `255, 255, 255` | `0 / 0 / 0 / 0` | Background halaman utama, surface kartu bersih, teks di atas `#233245` & `#b12f17` | `#233245` |

### Aturan Kontras & Keterbacaan (WCAG AA)
1. Teks di atas **Brand Yellow (`#ffc700`)** wajib menggunakan **Navy Blue (`#233245`)** — dilarang menaruh teks putih di atas kuning karena kontras rendah.
2. Teks di atas **Navy Blue (`#233245`)** menggunakan **Pure White (`#ffffff`)** atau **Brand Yellow (`#ffc700`)** untuk highlight judul/angka.
3. Teks di atas **Brand Red (`#b12f17`)** menggunakan **Pure White (`#ffffff`)**.
4. Teks di atas **White (`#ffffff`)** dan **Off-White (`#f0f0f0`)** menggunakan **Navy Blue (`#233245`)** atau slate gelap (`#334155` untuk teks pendukung).

### Implementasi CSS Tokens (`src/app/globals.css`)
```css
:root {
  --color-brand: #233245;
  --color-brand-deep: #192433;
  --color-brand-accent: #ffc700;
  --color-brand-accent-hover: #e5b300;
  --color-brand-red: #b12f17;
  --color-brand-red-hover: #962612;
  --color-ink: #233245;
  --color-muted: #526071;
  --color-surface: #ffffff;
  --color-surface-soft: #f0f0f0;
  --color-border: rgba(35, 50, 69, 0.14);
  --radius-card: 1rem;
  --container-max: 1280px;
  --section-space: clamp(4.5rem, 8vw, 7.5rem);
}
```

---

## 3. Tipografi (Typography)

- **Font Keluarga Resmi (Maksimal 2 Keluarga):**
  1. **Display / Brand Headings:** **`MADE Tommy`** (`MADE Tommy Soft` per Brand Guidelines; file lokal tersedia di `public/fonts/MadeTommy-{Light,Regular,Medium,Bold,ExtraBold}.otf`).
  2. **Editorial Body & UI Copy:** **`Plus Jakarta Sans`** (untuk keterbacaan optimal pada paragraf, navigasi, dan teks detail).
- **Font Stack Web:**
  - Heading & Display: `var(--font-made-tommy), var(--font-plus-jakarta), system-ui, sans-serif`
  - Body Copy: `var(--font-plus-jakarta), system-ui, sans-serif`

### Skala Tipografi Responsif (Editorial v2.0.0)
| Level | Desktop | Mobile | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display / Hero H1 | `64–80px` | `36–44px` | `700` | `1.04` | `-0.025em` |
| Section Heading H2 | `40–52px` | `28–34px` | `700` | `1.12` | `-0.02em` |
| Subheading H3 | `22–28px` | `18–22px` | `700` | `1.25` | `-0.015em` |
| Body Text | `16–18px` | `15–16px` | `400` | `1.65` | `0` |
| Caption / Navigation | `13–16px` | `13–15px` | `500–600` | `1.4` | `0` |
| Badge / Overline | `12px` | `12px` | `700` | `1.2` | `0.2em` (uppercase) |

---

## 4. Sistem Logo

Logo SMLONE INDONESIA memiliki **2 versi resmi**:
1. **Full-Color Version** (`/logos/logo-smlone-full-color.png`):
   - Digunakan pada latar **putih (`#ffffff`)** atau **terang (`#f0f0f0`)** seperti Navbar sticky terang dan kartu dokumen.
2. **White Version** (render monokrom putih `#ffffff`):
   - Digunakan pada latar **gelap (`#233245`)** atau **berwarna (`#b12f17` / photo overlay)** seperti Footer dark navy atau Hero overlay.

**Aturan Ruang Aman & Ukuran:**
- Jaga clear space minimal setara tinggi huruf `S` pada wordmark `SMLONE` di keempat sisi logo.
- Jangan meregangkan rasio aspek, memutar logo, atau mengubah warna di luar versi Full-Color dan White.
- Referensi standar penempatan aset sosial media (Feed/Story IG): kanan atas layout (referensi PDF `X 1649.00 px`, `Y 137.00 px`, `W 1.97%`, `H 1.97%`).

---

## 5. Layout, Grid, & Spasi

- **Container Max Width:** `1280px` (`max-w-7xl`), padding horizontal `1rem` (mobile), `1.5rem` (tablet), `2rem` (desktop).
- **Grid Responsif:**
  - Mobile (`< 640px`): `1 kolom` (stack vertikal penuh).
  - Tablet (`640px – 1023px`): `2 kolom` (`gap-6`).
  - Desktop (`≥ 1024px`): `3–4 kolom` sesuai kepadatan konten (`gap-8`).
- **Section Rhythm (Irama Visual):** Mengadopsi prinsip grid bergantian (*alternating white/off-white and navy*) dari Brand Guidelines:
  - White (`#ffffff`) ↔ Off-White (`#f0f0f0`) ↔ Navy (`#233245`) untuk pemisah visual yang tegas tanpa elemen dekoratif berlebihan.
- **Border Radius & Shadow:**
  - Button / Pill CTA: `rounded-xl` (`12px`) atau `rounded-full` untuk badge kategori program.
  - Card: `rounded-2xl` (`16px`), border halus `1px solid rgba(35, 50, 69, 0.08)`, shadow ringan (`0 8px 30px rgba(35, 50, 69, 0.06)`).

---

## 6. Komponen UI Inti (shadcn/ui + Tailwind CSS)

- **Buttons:**
  - `Primary CTA`: Background `#ffc700`, teks `#233245` bold, hover `#e5b300`.
  - `Secondary Dark`: Background `#233245`, teks `#ffffff` bold, hover `#192433`.
  - `Outline`: Border `1.5px solid #233245` (atau `#ffffff` di dark section), background transparan.
  - `WhatsApp CTA`: Aksen jelas dengan ikon komunikasi dan state hover yang responsif.
- **Program Category Pills:**
  - `CORE/ORATOR`: Kuning `#ffc700` dengan teks `#233245`.
  - `PROFESSIONAL`: Merah `#b12f17` dengan teks `#ffffff`.
  - `CORPORATE`: Navy `#233245` dengan teks `#ffffff`.
- **Accordion (FAQ):** State terbuka/tertutup halus, indikator chevron `Lucide`, area klik penuh, mendukung keyboard navigation (`Enter`/`Space`).
- **Testimonial Carousel:** Navigasi prev/next yang jelas, indikator slide aktif, responsif di touch & desktop.

---

## 7. Sumber Visual & Aset Resmi

Mengacu pada halaman 10 Brand Identity Guidelines:
- **Foto & Dokumentasi Asli (Prioritas Utama):** Foto gedung, kelas, dan kegiatan SMLONE (`public/images/building/`, `public/images/news/`).
- **Foto HD Bebas Royalti:** `https://www.pexels.com/`
- **Objek / Ilustrasi Pendukung:** `https://www.freepik.com/`
- **Ilustrasi 3D Pendukung:** `bit.ly/saly-figma`, `handz.design`, `avatarz.design`, `shapefest.com`, `amritpaldesign.com/toy-faces`, `icons8.com/l/3d-hands`, `anicons.design`.
- **Referensi Layout & Ide Konten:** `www.pinterest.com`, YouTube, buku/artikel, webinar.
