'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, Globe, Mail, Phone } from 'lucide-react';
import {
  NAV_LINKS,
  type NavLinkItem,
  type SectionId,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '@/lib/constants';
import { scrollToSection } from '@/lib/useActiveSection';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { BrandLogo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname() ?? '/';
  const isHome = pathname === '/';

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavLinkItem,
  ) => {
    if (item.kind === 'section' && isHome) {
      e.preventDefault();
      scrollToSection(item.id as SectionId);
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isHome) {
      scrollToSection('home');
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-[#192433] text-white">
      <div className="smlone-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-5 sm:col-span-2 lg:col-span-5">
            <BrandLogo variant="white" className="h-24 sm:h-28" />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-accent)]">
              Making You Better You
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.companyName} menghadirkan pengalaman belajar yang
              mendukung perkembangan kemampuan, karakter, dan potensi setiap
              individu.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/55">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className="transition-colors hover:text-[var(--color-brand-accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm text-white/80 lg:col-span-4">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/55">
              Official Contact
            </h3>
            <p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--color-brand-accent)]"
              >
                <Phone className="h-4 w-4 text-[var(--color-brand-accent)]" strokeWidth={1.75} />
                <span>CS / WhatsApp: {SITE_CONFIG.csPhoneDisplay}</span>
              </a>
            </p>
            <p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-[var(--color-brand-accent)]"
              >
                <Mail className="h-4 w-4 text-[var(--color-brand-accent)]" strokeWidth={1.75} />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </p>
            <p>
              <a
                href={SITE_CONFIG.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--color-brand-accent)]"
              >
                <Globe className="h-4 w-4 text-[var(--color-brand-accent)]" strokeWidth={1.75} />
                <span>{SITE_CONFIG.websiteDisplay}</span>
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* 1. Youtube SMLONE Official */}
              <a
                href={SITE_CONFIG.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Youtube SMLONE Official"
                title="Youtube SMLONE Official"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF0000] text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                </svg>
              </a>

              {/* 2. Instagram SMLONE Official */}
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram SMLONE Official"
                title="Instagram SMLONE Official"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.15 2.05a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
                </svg>
              </a>

              {/* 3. Facebook SMLONE Official */}
              <a
                href={SITE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook SMLONE Official"
                title="Facebook SMLONE Official"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13A22.7 22.7 0 0 0 14.31 4c-2.46 0-4.14 1.5-4.14 4.25v2.35H7.4v3.2h2.77V22h3.33Z" />
                </svg>
              </a>

              {/* 4. Customer Service SMLONE Official */}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Customer Service SMLONE Official"
                title="Customer Service SMLONE Official"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>

              {/* 5. Tiktok SMLONE Official */}
              <a
                href={SITE_CONFIG.socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tiktok SMLONE Official"
                title="Tiktok SMLONE Official"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0f172a] text-white ring-1 ring-white/20 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.26 8.26 0 0 0 4.77 1.52V6.89a4.84 4.84 0 0 1-1.01-.2Z" />
                </svg>
              </a>

              {/* 6. Linkedin SMLONE Official */}
              <a
                href={SITE_CONFIG.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linkedin SMLONE Official"
                title="Linkedin SMLONE Official"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A66C2] text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.03-1.62-4.44-3.78-4.44-1.74 0-2.52.96-2.96 1.63V8.5H10.3c.05.93 0 11 0 11h3.4v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1.01 1.85 2.49V19.5h3.4l-.5-6.48Z" />
                </svg>
              </a>
            </div>
            <p>
              © {year} {SITE_CONFIG.companyName}. All rights reserved.
            </p>
          </div>
          <a
            href={isHome ? '#home' : '#top'}
            onClick={handleBackToTop}
            aria-label="Back to Top"
            title="Back to Top"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-brand-accent)] hover:bg-[var(--color-brand-accent)] hover:text-[var(--color-brand)]"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
