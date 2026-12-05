# CONTENT STRUCTURE — SMLONE Official Landing Page

**Versi Dokumen:** 2.0.0 (Single-Page Architecture)  
**Prinsip Utama:** Seluruh konten website dikelola secara statis dan terverifikasi di `src/data/` tanpa CMS/database. Tidak ada data fiktif untuk alamat cabang, statistik, atau testimoni.

---

## 1. Struktur File Data (`src/data/`)

| File | Cakupan Data | Digunakan Pada Section |
| :--- | :--- | :--- |
| `company.ts` | Identitas resmi, pilar (`SKILL`, `MANNER`, `LIFE`), Visi & Misi, 3 Founders (Certified Training Experts), Nilai & Metode | `#home`, `#about`, Footer |
| `programs.ts` | 3 program resmi (`CORE/ORATOR`, `PROFESSIONAL`, `CORPORATE`), poster resmi, tujuan, metode, highlights | `#programs` |
| `branches.ts` | 3 cabang Medan (`SMLONE Timor`, `SMLONE Cemara Asri`, `SMLONE Tritura`), alamat terverifikasi (`Jl. Timor No. 10F...`), placeholder jujur untuk cabang yang belum terverifikasi | `#branches` |
| `faqs.ts` | Daftar FAQ dalam 8 kategori resmi + `isFeaturedHome` | `#faq` & `FAQPage` JSON-LD |

---

## 2. Skema Data TypeScript

### 2.1 Program (`ProgramItem`)
```ts
export type ProgramCategory = 'CORPORATE' | 'CORE/ORATOR' | 'PROFESSIONAL';

export interface ProgramItem {
  slug: string;
  name: string;
  category: ProgramCategory;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  targetAudience: string;
  highlights: string[];
  learningObjectives: string[];
  learningMethods: string[];
  activities: string[];
  gallery: string[];
  faqs: { question: string; answer: string }[];
  featured?: boolean;
}
```

### 2.2 Cabang (`BranchItem`)
```ts
export interface BranchItem {
  slug: string;
  name: string;
  city: string;
  region: string;
  image?: string;
  address: string;
  isAddressVerified: boolean;
  phone: string;
  whatsappNumber: string;
  operatingHours: string;
  googleMapsUrl?: string;
  featured?: boolean;
}
```

### 2.3 FAQ (`FAQItem`)
```ts
export type FAQCategory =
  | 'General Information'
  | 'Programs'
  | 'Registration'
  | 'Learning Process'
  | 'Branches'
  | 'Payment'
  | 'Parents & Students'
  | 'Contact & Support';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  isPopular?: boolean;
  isFeaturedHome?: boolean;
}
```

---

## 3. Kebijakan Integritas Konten

1. Hanya **SMLONE Timor** yang menampilkan foto gedung (`smlone-building-full.webp`) dan alamat jalan resmi (`Jl. Timor No. 10F, Gg. Buntu, Kec. Medan Tim., Kota Medan, Sumatera Utara 20232`).
2. **SMLONE Cemara Asri** dan **SMLONE Tritura** menampilkan informasi placeholder jujur dan mengarahkan pengunjung menghubungi Customer Service resmi (`0811 6505 815`) untuk jadwal kunjungan & lokasi detail.
3. Foto poster dan gedung memakai rasio kontainer sesuai dimensi asli file (`3:4` atau `4:5` dan panoramic `712:266`) agar tidak ada wajah atau teks penting yang terpotong.
