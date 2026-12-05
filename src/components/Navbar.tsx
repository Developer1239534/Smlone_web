'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import {
  NAV_LINKS,
  type NavItemId,
  type NavLinkItem,
  type SectionId,
} from '@/lib/constants';
import { scrollToSection, useActiveSection } from '@/lib/useActiveSection';
import { cn } from '@/lib/utils';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { BranchConsultationButton } from './BranchConsultationButton';
import { BrandLogo } from './Logo';
import { EASE_SMOOTH } from './ScrollReveal';

const SECTION_IDS: readonly SectionId[] = NAV_LINKS.filter(
  (n) => n.kind === 'section',
).map((n) => n.id as SectionId);

export function Navbar() {
  const pathname = usePathname() ?? '/';
  const isHome = pathname === '/';
  const isCareerRoute = pathname === '/career' || pathname.startsWith('/career/');
  const activeSection = useActiveSection(SECTION_IDS);
  const activeNavId: NavItemId = isCareerRoute ? 'career' : activeSection;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const reduced = useReducedMotion();

  const isTransparent = isHome && !scrolled && !mobileOpen;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (isHome) {
      e.preventDefault();
      scrollToSection('home');
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavLinkItem,
  ) => {
    setMobileOpen(false);
    if (item.kind === 'section' && isHome) {
      e.preventDefault();
      scrollToSection(item.id as SectionId);
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isTransparent
          ? 'bg-transparent text-white'
          : 'bg-white/95 text-[var(--color-ink)] backdrop-blur-md shadow-[0_1px_0_var(--color-border)]',
      )}
    >
      <div className="smlone-container flex h-[88px] items-center justify-between gap-6 sm:h-[96px]">
        <Link
          href="/"
          onClick={handleLogoClick}
          aria-label="SMLONE Beranda"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)] focus-visible:ring-offset-2"
        >
          <BrandLogo
            variant={isTransparent ? 'white' : 'full-color'}
            priority
            className="h-16 sm:h-[74px] lg:h-[78px]"
          />
        </Link>

        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeNavId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={
                  isActive && item.kind === 'route' ? 'page' : undefined
                }
                className={cn(
                  'group relative rounded-md px-1 py-1.5 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)]',
                  isTransparent
                    ? isActive
                      ? 'text-[var(--color-brand-accent)]'
                      : 'text-white/90 hover:text-white'
                    : isActive
                      ? 'font-semibold text-[var(--color-ink)]'
                      : 'text-[var(--color-ink)]/75 hover:text-[var(--color-ink)]',
                )}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                    className="absolute inset-x-1 -bottom-0.5 h-[2px] bg-[var(--color-brand-accent)]"
                  />
                ) : (
                  <span className="absolute inset-x-1 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-current/40 transition-transform duration-200 group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <BranchConsultationButton
            includeProfessional
            className="smlone-hover-lift inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-accent)] px-5 text-sm font-bold text-[var(--color-brand)] hover:bg-[var(--color-brand-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-brand)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Contact Us</span>
          </BranchConsultationButton>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)]',
            isTransparent
              ? 'border-white/25 text-white hover:bg-white/10'
              : 'border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)]',
          )}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
            className="overflow-hidden border-t border-[var(--color-border)] bg-white text-[var(--color-ink)] lg:hidden"
          >
            <nav
              aria-label="Navigasi Mobile"
              className="flex flex-col gap-1 px-5 py-5"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeNavId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={
                      isActive && item.kind === 'route' ? 'page' : undefined
                    }
                    className={cn(
                      'rounded-xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233245]',
                      isActive
                        ? 'bg-[var(--color-surface-soft)] font-semibold text-[var(--color-ink)]'
                        : 'text-[var(--color-ink)]/80 hover:bg-[var(--color-surface-soft)]',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <BranchConsultationButton
                includeProfessional
                onTriggerClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-accent)] px-5 text-sm font-bold text-[var(--color-brand)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Contact Us</span>
              </BranchConsultationButton>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
