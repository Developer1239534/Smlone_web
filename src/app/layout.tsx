import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { SITE_CONFIG } from '@/lib/constants';
import { AssetProtectionGuard } from '@/components/AssetProtectionGuard';
import { MotionProvider } from '@/components/ScrollReveal';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import './globals.css';

const madeTommy = localFont({
  src: [
    { path: '../../public/fonts/MadeTommy-Light.otf', weight: '300', style: 'normal' },
    { path: '../../public/fonts/MadeTommy-Regular.otf', weight: '400', style: 'normal' },
    { path: '../../public/fonts/MadeTommy-Medium.otf', weight: '500', style: 'normal' },
    { path: '../../public/fonts/MadeTommy-Bold.otf', weight: '700', style: 'normal' },
    { path: '../../public/fonts/MadeTommy-ExtraBold.otf', weight: '800', style: 'normal' },
  ],
  variable: '--font-made-tommy',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.websiteUrl),
  title: {
    default: 'SMLONE INDONESIA | SKILL MANNER & LIFE',
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    'Website resmi SMLONE. Lembaga pengembangan karakter, public speaking, dan keahlian (Skill, Manner, Life) untuk Core & Orator, Professional, dan Corporate.',
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_CONFIG.websiteUrl,
    siteName: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE_CONFIG.companyName,
    alternateName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.websiteUrl,
    slogan: SITE_CONFIG.tagline,
    telephone: SITE_CONFIG.csPhoneDisplay,
    email: SITE_CONFIG.email,
  };

  return (
    <html lang="id" className={`${madeTommy.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#233245] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <MotionProvider>
          <AssetProtectionGuard />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
