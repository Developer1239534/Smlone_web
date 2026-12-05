import Link from 'next/link';
import { ArrowLeft, BriefcaseBusiness } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

/**
 * Clean, minimalist Coming Soon view for SMLONE Career opportunities (/career).
 */
export function CareerPage() {
  return (
    <section
      id="career"
      aria-labelledby="career-heading"
      className="relative flex min-h-[calc(100vh-88px)] items-center bg-gradient-to-b from-white via-[var(--color-surface)] to-[var(--color-surface-soft)]/70 pt-36 pb-20 sm:min-h-[calc(100vh-96px)] sm:pt-44 sm:pb-28"
    >
      <div className="smlone-container w-full">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[var(--color-brand)]/10 bg-white p-8 shadow-[0_24px_60px_-32px_rgba(35,50,69,0.14)] sm:p-12 lg:p-14">
          {/* Status badge & restrained icon anchor */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-brand-accent)]/60 bg-[var(--color-brand-accent)]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--color-brand-accent)]"
              />
              Coming Soon
            </span>

            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-brand)] text-[var(--color-brand-accent)]"
            >
              <BriefcaseBusiness className="h-5 w-5" strokeWidth={1.75} />
            </span>
          </div>

          {/* Editorial subtitle & main heading */}
          <div className="mt-8 space-y-3">
            <p className="font-editorial text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)] sm:text-sm">
              Build Your Future with SMLONE
            </p>
            <h1
              id="career-heading"
              className="font-editorial text-3xl font-extrabold tracking-tight text-[var(--color-brand)] sm:text-4xl lg:text-5xl"
            >
              Career at SMLONE
            </h1>
          </div>

          <div
            aria-hidden="true"
            className="mt-6 h-[2px] w-14 rounded-full bg-[var(--color-brand-accent)]"
          />

          {/* Primary message & supporting preparation note */}
          <div className="mt-6 space-y-3">
            <p className="body-text font-medium text-[var(--color-brand)]">
              Exciting career opportunities at SMLONE are coming soon. Stay
              tuned for updates!
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              Informasi peluang karier dan kesempatan bergabung bersama tim
              SMLONE saat ini sedang dipersiapkan.
            </p>
          </div>

          {/* Bottom minimal navigation & core pillars */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[var(--color-border)] pt-7 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="smlone-hover-lift inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-brand)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-deep)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)] focus-visible:ring-offset-2"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
              <span>Kembali ke Beranda</span>
            </Link>

            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--color-muted)]">
              {SITE_CONFIG.pillars.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

