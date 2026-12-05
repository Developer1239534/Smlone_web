'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { EASE_SMOOTH } from '@/components/ScrollReveal';
import { StoryScene } from '@/components/storytelling/StoryScene';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { BRANCHES } from '@/data/branches';
import {
  STORY_MEDIA_QUERIES,
  scheduleScrollTriggerRefresh,
  useStorytelling,
} from '@/hooks/useStorytelling';
import { buildWhatsAppUrl } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function BranchesSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const headingRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  const [selectedSlug, setSelectedSlug] = React.useState(
    BRANCHES[0]?.slug ?? '',
  );
  const reduced = useReducedMotion();

  const handleSelectBranch = (slug: string) => {
    setSelectedSlug(slug);
    scheduleScrollTriggerRefresh(320);
  };

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.desktopAndLaptop, () => {
        if (headingRef.current) {
          gsap.fromTo(
            headingRef.current,
            { opacity: 0.35, y: 18 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: headingRef.current,
                start: 'top 90%',
                end: 'top 60%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (panelRef.current) {
          gsap.fromTo(
            panelRef.current,
            { opacity: 0.35, y: 20 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: panelRef.current,
                start: 'top 90%',
                end: 'top 62%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });

      mm.add(STORY_MEDIA_QUERIES.tabletAndDown, () => {
        if (headingRef.current) {
          gsap.fromTo(
            headingRef.current,
            { opacity: 0.4, y: 12 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: headingRef.current,
                start: 'top 92%',
                end: 'top 65%',
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (panelRef.current) {
          gsap.fromTo(
            panelRef.current,
            { opacity: 0.4, y: 14 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: panelRef.current,
                start: 'top 92%',
                end: 'top 65%',
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    },
    sectionRef,
    [],
  );

  const activeBranch =
    BRANCHES.find((b) => b.slug === selectedSlug) ?? BRANCHES[0];

  return (
    <StoryScene
      ref={sectionRef}
      id="branches"
      sceneNumber="04"
      seam="none"
      className="smlone-section border-t border-[var(--color-brand)]/10 bg-[var(--color-surface)]"
    >
      <div className="smlone-container space-y-12">
        <div ref={headingRef} data-story-anim>
          <SectionHeading
            overline="Our Branches"
            title="Lokasi Learning Center SMLONE."
            description="Pilih cabang SMLONE di Medan untuk melihat informasi lokasi, alamat resmi, dan terhubung langsung melalui WhatsApp."
          />
        </div>

        {activeBranch && (
          <div
            ref={panelRef}
            data-story-anim
            className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface-soft)]/70 p-4 sm:gap-8 sm:p-6 lg:grid-cols-12 lg:p-8"
          >
            <div className="min-w-0 space-y-3 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-red)]">
                Pilih Lokasi Cabang
              </p>
              <div className="space-y-2.5">
                {BRANCHES.map((branch) => {
                  const isSelected = activeBranch.slug === branch.slug;
                  return (
                    <button
                      key={branch.slug}
                      type="button"
                      onClick={() => handleSelectBranch(branch.slug)}
                      className={cn(
                        'relative min-h-[58px] w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer',
                        isSelected
                          ? 'border-[var(--color-brand)] text-white'
                          : 'border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-brand)]/40',
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="branch-active-card"
                          transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                          className="absolute inset-0 rounded-2xl bg-[var(--color-brand)]"
                        />
                      )}
                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p
                            className={cn(
                              'text-[11px] font-bold uppercase tracking-[0.16em]',
                              isSelected
                                ? 'text-[var(--color-brand-accent)]'
                                : 'text-[var(--color-brand-red)]',
                            )}
                          >
                            {branch.city} · {branch.region}
                          </p>
                          <p className="font-editorial text-lg font-bold">
                            {branch.name}
                          </p>
                        </div>
                        <Navigation
                          className={cn(
                            'h-4 w-4 shrink-0 transition-transform duration-200',
                            isSelected
                              ? 'translate-x-0.5 text-[var(--color-brand-accent)]'
                              : 'text-[var(--color-muted)]',
                          )}
                          strokeWidth={1.75}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBranch.slug}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                  className="space-y-5 rounded-2xl bg-white p-4 shadow-xs sm:p-6"
                >
                  {/* Interactive Google Map pin for each SMLONE branch */}
                  <div className="relative h-[260px] w-full overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] sm:h-[310px]">
                    <iframe
                      key={activeBranch.mapEmbedUrl}
                      src={activeBranch.mapEmbedUrl}
                      title={`Peta Lokasi ${activeBranch.name}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>

                  {/* Verified branch details & quick actions */}
                  <div className="grid grid-cols-1 items-start gap-5 pt-1 sm:grid-cols-12">
                    <div className="min-w-0 space-y-3 sm:col-span-7">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand-red)]">
                          {activeBranch.city} · {activeBranch.region}
                        </p>
                        <h3 className="mt-1 font-editorial text-2xl font-bold text-[var(--color-ink)]">
                          {activeBranch.name}
                        </h3>
                      </div>

                      <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-red)]"
                          strokeWidth={1.75}
                        />
                        <span>{activeBranch.address}</span>
                      </p>

                      <div className="space-y-1.5 text-sm text-[var(--color-ink)]">
                        <p className="flex items-center gap-2.5 font-semibold">
                          <Phone
                            className="h-4 w-4 shrink-0 text-[var(--color-brand)]"
                            strokeWidth={1.75}
                          />
                          <span>{activeBranch.phone}</span>
                        </p>
                        <p className="flex items-start gap-2.5 text-xs text-[var(--color-muted)]">
                          <Clock
                            className="mt-0.5 h-4 w-4 shrink-0"
                            strokeWidth={1.75}
                          />
                          <span>{activeBranch.operatingHours}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5 sm:col-span-5 sm:items-stretch sm:justify-end">
                      <a
                        href={buildWhatsAppUrl(
                          `Halo SMLONE (${activeBranch.name}), saya ingin menanyakan informasi program dan jadwal.`,
                          activeBranch.whatsappNumber,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="smlone-hover-lift inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-accent)] px-4 text-xs font-bold text-[var(--color-brand)] hover:bg-[var(--color-brand-accent-hover)]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>WhatsApp Cabang</span>
                      </a>
                      <a
                        href={activeBranch.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--color-brand)]/25 px-4 text-xs font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-surface-soft)]"
                      >
                        <span>Buka Google Maps</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </StoryScene>
  );
}
