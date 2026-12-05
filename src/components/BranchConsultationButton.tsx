'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Briefcase, MapPin, Phone, X } from 'lucide-react';
import { EASE_SMOOTH } from '@/components/ScrollReveal';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { BRANCHES, type BranchItem } from '@/data/branches';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface BranchConsultationButtonProps {
  children: React.ReactNode;
  className?: string;
  programLabel?: string;
  includeProfessional?: boolean;
  onTriggerClick?: () => void;
  buildBranchMessage?: (branch: BranchItem) => string;
  professionalMessage?: string;
}

/**
 * Interactive consultation CTA button that opens a branch selector modal
 * displaying the 3 official SMLONE branches (and optional Professional service)
 * with each branch's verified WhatsApp number.
 */
export function BranchConsultationButton({
  children,
  className,
  programLabel,
  includeProfessional = false,
  onTriggerClick,
  buildBranchMessage,
  professionalMessage,
}: BranchConsultationButtonProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const titleId = React.useId();
  const reduced = useReducedMotion();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const handleOpen = () => {
    onTriggerClick?.();
    setIsOpen(true);
  };

  const getBranchMessage = (branch: BranchItem) => {
    const label = branch.serviceLabel ?? branch.name;
    if (buildBranchMessage) return buildBranchMessage(branch);
    if (programLabel) {
      return `Halo ${label}, saya ingin berkonsultasi mengenai program ${programLabel}.`;
    }
    return `Halo ${label}, saya ingin berkonsultasi mengenai program pembelajaran yang tersedia.`;
  };

  const proMessage =
    professionalMessage ??
    'Halo Tim Layanan Profesional SMLONE, saya ingin berkonsultasi mengenai program For Professionals & Adults / Corporate Training.';

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={cn('cursor-pointer', className)}
      >
        {children}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f172a]/70 p-4 backdrop-blur-xs"
              >
                <motion.div
                  initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }
                  }
                  transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white shadow-2xl"
                >
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-brand)] px-6 py-5 text-white">
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-brand-accent)]">
                        KONSULTASI WHATSAPP SMLONE
                      </p>
                      <h3
                        id={titleId}
                        className="font-editorial text-xl font-bold text-white"
                      >
                        Pilih Cabang Tujuan Anda
                      </h3>
                      {programLabel && (
                        <p className="text-xs text-white/80">
                          Program:{' '}
                          <span className="font-semibold text-[var(--color-brand-accent)]">
                            {programLabel}
                          </span>
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label="Tutup pilihan cabang"
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)]"
                    >
                      <X className="h-4 w-4" strokeWidth={2} />
                    </button>
                  </div>

                  {/* Branch List */}
                  <div className="space-y-3 p-5 sm:p-6">
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      Silakan pilih salah satu dari 3 cabang SMLONE di bawah ini
                      untuk terhubung langsung ke WhatsApp admin cabang:
                    </p>

                    <div className="space-y-2.5">
                      {BRANCHES.map((branch) => (
                        <a
                          key={branch.slug}
                          href={buildWhatsAppUrl(
                            getBranchMessage(branch),
                            branch.whatsappNumber,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setIsOpen(false)}
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-soft)]/55 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-brand-accent)] hover:bg-[#fffdf5] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-brand)] text-[var(--color-brand-accent)] transition-colors group-hover:bg-[var(--color-brand-accent)] group-hover:text-[var(--color-brand)]">
                              <MapPin className="h-4 w-4" strokeWidth={2} />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-editorial text-sm font-bold text-[var(--color-brand)] sm:text-base">
                                {branch.serviceLabel ?? branch.name}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--color-muted)]">
                                <Phone
                                  className="h-3 w-3 text-[var(--color-brand-red)]"
                                  strokeWidth={2}
                                />
                                <span>{branch.phone}</span>
                                <span className="text-[var(--color-border)]">
                                  ·
                                </span>
                                <span className="truncate">{branch.region}</span>
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--color-brand-accent)] px-3 py-2 text-xs font-bold text-[var(--color-brand)] transition-colors group-hover:bg-[var(--color-brand)] group-hover:text-white">
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Chat</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                              strokeWidth={2}
                            />
                          </span>
                        </a>
                      ))}
                    </div>

                    {includeProfessional && (
                      <div className="pt-2">
                        <a
                          href={buildWhatsAppUrl(
                            proMessage,
                            SITE_CONFIG.professionalWhatsappNumber,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setIsOpen(false)}
                          className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-brand)]/20 bg-[var(--color-brand)] px-4 py-3.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-brand-deep)] hover:shadow-md"
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[var(--color-brand-accent)]">
                              <Briefcase
                                className="h-4 w-4"
                                strokeWidth={2}
                              />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-editorial text-sm font-bold text-white">
                                Layanan Profesional &amp; Korporasi
                              </p>
                              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-white/75">
                                <Phone className="h-3 w-3 text-[var(--color-brand-accent)]" />
                                <span>{SITE_CONFIG.professionalPhoneDisplay}</span>
                                <span>·</span>
                                <span className="truncate">
                                  Dewasa, Eksekutif &amp; Perusahaan
                                </span>
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--color-brand-accent)] px-3 py-2 text-xs font-bold text-[var(--color-brand)]">
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Chat</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                              strokeWidth={2}
                            />
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
