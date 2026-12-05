export const BRAND_COLORS = {
  navy: '#233245',
  navyDeep: '#192433',
  yellow: '#ffc700',
  yellowHover: '#e5b300',
  surface: '#f0f0f0',
  red: '#b12f17',
  redHover: '#962612',
  white: '#ffffff',
} as const;

export const SITE_CONFIG = {
  brandName: 'SMLONE',
  companyName: 'SMLONE',
  tagline: 'Making You, Better You',
  pillars: ['SKILL', 'MANNER', 'LIFE'] as const,
  websiteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.smlone.com',
  websiteDisplay: 'www.smlone.com',
  csPhoneDisplay: '0811 6505 815',
  /** Official WhatsApp number in E.164 digits without `+` (CS / Center Point). */
  whatsappNumber: '628116505815',
  /** Official WhatsApp number for Professionals & Adults / Corporate services. */
  professionalPhoneDisplay: '0811 6785 818',
  professionalWhatsappNumber: '628116785818',
  email: 'info@smlone.com',
  instagramHandle: '@smloneid',
  socialLinks: {
    instagram: 'https://www.instagram.com/smloneid/',
    youtube: 'https://www.youtube.com/@smlone',
    facebook: 'https://www.facebook.com/smloneid',
    tiktok: 'https://www.tiktok.com/@smloneid',
    linkedin: 'https://www.linkedin.com/company/smlone-indonesia',
    spotify: 'https://open.spotify.com/',
  },
} as const;

export type SectionId = 'home' | 'about' | 'programs' | 'branches' | 'faq';
export type NavItemId = SectionId | 'career';

export interface NavLinkItem {
  label: string;
  id: NavItemId;
  href: string;
  kind: 'section' | 'route';
}

/** Main Navigation — Home, About, Programs, Branches, Career, FAQ */
export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Home', id: 'home', href: '/#home', kind: 'section' },
  { label: 'About', id: 'about', href: '/#about', kind: 'section' },
  { label: 'Programs', id: 'programs', href: '/#programs', kind: 'section' },
  { label: 'Branches', id: 'branches', href: '/#branches', kind: 'section' },
  { label: 'Career', id: 'career', href: '/career', kind: 'route' },
  { label: 'FAQ', id: 'faq', href: '/#faq', kind: 'section' },
];

export function buildWhatsAppUrl(
  message = 'Halo SMLONE, saya ingin mengetahui informasi lebih lanjut mengenai program yang tersedia.',
  phoneNumber: string = SITE_CONFIG.whatsappNumber,
): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
