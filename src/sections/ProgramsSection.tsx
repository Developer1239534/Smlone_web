'use client';

import * as React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Gift,
  GraduationCap,
  HeartHandshake,
  Mic,
  Search,
  Target,
  Users,
} from 'lucide-react';
import { BranchConsultationButton } from '@/components/BranchConsultationButton';
import { SectionHeading } from '@/components/SectionHeading';
import { EASE_SMOOTH } from '@/components/ScrollReveal';
import { StoryScene } from '@/components/storytelling/StoryScene';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import {
  APPRENTICE_DETAILS,
  CORE_LEVELS_DETAILS,
  KIDS_TEENS_TRACK,
  ORATOR_SOCIETY_DETAILS,
  PROFESSIONALS_ADULTS_TRACK,
  PROGRAMS_OVERVIEW,
  type ApprenticeDetailItem,
  type KidsProgramId,
  type OratorFocusItem,
  type ProgramAudienceTrack,
} from '@/data/programs';
import {
  STORY_MEDIA_QUERIES,
  scheduleScrollTriggerRefresh,
  useStorytelling,
} from '@/hooks/useStorytelling';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

const TRACK_FILTERS: readonly { id: ProgramAudienceTrack; label: string }[] = [
  { id: 'ALL', label: 'Semua Program' },
  { id: 'KIDS_TEENS', label: 'Kids & Teens' },
  { id: 'PROFESSIONALS_ADULTS', label: 'Professionals & Adults' },
];

const KIDS_BADGE_COLORS = {
  red: {
    pill: 'bg-[#ea4b35] text-white',
    gradeBorder: 'border-[#ea4b35]/60 text-[#ea4b35]',
  },
  teal: {
    pill: 'bg-[#0298b3] text-white',
    gradeBorder: 'border-[#0298b3]/60 text-[#0298b3]',
  },
  navy: {
    pill: 'bg-[var(--color-brand)] text-white',
    gradeBorder: 'border-[var(--color-brand)]/40 text-[var(--color-brand)]',
  },
} as const;

function renderApprenticeIcon(iconKey: ApprenticeDetailItem['iconKey']) {
  if (iconKey === 'search') {
    return <Search className="h-6 w-6 text-white" strokeWidth={1.8} />;
  }
  if (iconKey === 'award') {
    return <Award className="h-6 w-6 text-white" strokeWidth={1.8} />;
  }
  return <Gift className="h-6 w-6 text-white" strokeWidth={1.8} />;
}

function renderOratorIcon(iconKey: OratorFocusItem['iconKey']) {
  if (iconKey === 'confidence') {
    return <Award className="h-5 w-5 text-white" strokeWidth={1.85} />;
  }
  if (iconKey === 'emotional') {
    return <HeartHandshake className="h-5 w-5 text-white" strokeWidth={1.85} />;
  }
  if (iconKey === 'challenge') {
    return <Target className="h-5 w-5 text-white" strokeWidth={1.85} />;
  }
  if (iconKey === 'speaking') {
    return <Mic className="h-5 w-5 text-white" strokeWidth={1.85} />;
  }
  return <Users className="h-5 w-5 text-white" strokeWidth={1.85} />;
}

export function ProgramsSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const kidsBandRef = React.useRef<HTMLDivElement>(null);
  const adultsBandRef = React.useRef<HTMLDivElement>(null);

  const [selectedTrack, setSelectedTrack] =
    React.useState<ProgramAudienceTrack>('ALL');
  const [selectedKidsProgram, setSelectedKidsProgram] =
    React.useState<KidsProgramId>('apprentice');
  const reduced = useReducedMotion();

  const handleSelectTrack = (track: ProgramAudienceTrack) => {
    setSelectedTrack(track);
    scheduleScrollTriggerRefresh(320);
  };

  const handleSelectKidsProgram = (id: KidsProgramId) => {
    setSelectedKidsProgram(id);
    scheduleScrollTriggerRefresh(320);
  };

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.desktopAndLaptop, () => {
        if (headerRef.current) {
          gsap.fromTo(
            headerRef.current,
            { opacity: 0.35, y: 18 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: headerRef.current,
                start: 'top 90%',
                end: 'top 55%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        [kidsBandRef.current, adultsBandRef.current].forEach((band) => {
          if (!band) return;
          gsap.fromTo(
            band,
            { opacity: 0.35, y: 20 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: band,
                start: 'top 90%',
                end: 'top 55%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });

      mm.add(STORY_MEDIA_QUERIES.tabletAndDown, () => {
        [headerRef.current, kidsBandRef.current, adultsBandRef.current].forEach(
          (el) => {
            if (!el) return;
            gsap.fromTo(
              el,
              { opacity: 0.45, y: 14 },
              {
                opacity: 1,
                y: 0,
                ease: 'none',
                force3D: true,
                scrollTrigger: {
                  trigger: el,
                  start: 'top 92%',
                  end: 'top 65%',
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                },
              },
            );
          },
        );
      });
    },
    sectionRef,
    [selectedTrack],
  );

  const showKidsTrack =
    selectedTrack === 'ALL' || selectedTrack === 'KIDS_TEENS';
  const showAdultsTrack =
    selectedTrack === 'ALL' || selectedTrack === 'PROFESSIONALS_ADULTS';

  const activeKidsMeta =
    KIDS_TEENS_TRACK.cards.find((c) => c.id === selectedKidsProgram) ??
    KIDS_TEENS_TRACK.cards[0];

  return (
    <StoryScene
      ref={sectionRef}
      id="programs"
      sceneNumber="03"
      seam="light-to-soft"
      className="smlone-section bg-[var(--color-surface-soft)]"
    >
      <div className="smlone-container space-y-12 lg:space-y-16">
        {/* Section Heading + Track Selector Pills */}
        <div
          ref={headerRef}
          data-story-anim
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <SectionHeading
            overline={PROGRAMS_OVERVIEW.brandTitle}
            title={PROGRAMS_OVERVIEW.headline}
          />

          <div className="flex flex-wrap gap-2">
            {TRACK_FILTERS.map((filter) => {
              const active = selectedTrack === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => handleSelectTrack(filter.id)}
                  className={cn(
                    'relative inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer sm:px-5',
                    active
                      ? 'text-[var(--color-brand-accent)]'
                      : 'bg-white text-[var(--color-ink)] hover:bg-[var(--color-brand)]/10',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="programs-track-pill"
                      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                      className="absolute inset-0 rounded-full bg-[var(--color-brand)]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TRACK 1: FOR KIDS & TEENS (Slides 1, 3, 4, 5) */}
        {showKidsTrack && (
          <div
            ref={kidsBandRef}
            data-story-anim
            className="space-y-8 border-t border-[var(--color-brand)]/12 pt-10 lg:space-y-10 lg:pt-12"
          >
            {/* Header & Verbatim Copy */}
            <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-2.5 lg:col-span-5">
                <p className="font-editorial text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
                  {KIDS_TEENS_TRACK.title}
                </p>
                <span className="inline-block rounded-lg bg-[var(--color-brand-accent)] px-4 py-1.5 font-editorial text-lg font-extrabold tracking-wide text-[var(--color-brand)] sm:text-xl">
                  {KIDS_TEENS_TRACK.subtitle}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-ink)]/85 sm:text-base lg:col-span-7">
                {KIDS_TEENS_TRACK.description}
              </p>
            </div>

            {/* 3 Selector Program Cards: The Apprentice, Core Program, Orator Society */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              {KIDS_TEENS_TRACK.cards.map((card) => {
                const isSelected = selectedKidsProgram === card.id;
                const tone = KIDS_BADGE_COLORS[card.accentColor];
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelectKidsProgram(card.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'group flex flex-col gap-3.5 rounded-3xl bg-white p-3.5 text-left transition-all duration-300 cursor-pointer sm:p-4',
                      isSelected
                        ? 'ring-2 ring-[var(--color-brand-accent)] shadow-[0_20px_44px_-22px_rgba(35,50,69,0.28)]'
                        : 'border border-[var(--color-border)] hover:-translate-y-1 hover:border-[var(--color-brand)]/35',
                    )}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--color-surface-soft)]">
                      {card.image ? (
                        <Image
                          src={card.image}
                          alt={`${card.name} — ${card.gradeLabel}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 32vw"
                          unoptimized
                          className={cn(
                            'object-cover transition-transform duration-500 group-hover:scale-[1.03]',
                            card.id === 'apprentice' && 'object-[50%_58%]',
                            card.id === 'orator' && 'object-top',
                          )}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[var(--color-brand)]/25 bg-[var(--color-surface-soft)] px-5 text-center">
                          <div className="h-6 w-[1px] bg-[var(--color-brand-accent)]" />
                          <p className="mt-2 font-editorial text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand)]">
                            {card.photoNote ?? 'Foto segera diperbarui'}
                          </p>
                          <div className="mt-2 h-6 w-[1px] bg-[var(--color-brand-accent)]" />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 pt-0.5">
                      <div
                        className={cn(
                          'flex min-h-[40px] w-full items-center justify-center rounded-xl px-4 text-sm font-bold tracking-wide sm:text-base',
                          tone.pill,
                        )}
                      >
                        {card.name}
                      </div>
                      <div
                        className={cn(
                          'flex min-h-[38px] w-full items-center justify-center rounded-xl border-2 px-4 text-sm font-bold tracking-wider sm:text-base',
                          tone.gradeBorder,
                        )}
                      >
                        {card.gradeLabel}
                      </div>
                    </div>

                    <p
                      className={cn(
                        'text-center text-xs font-bold uppercase tracking-[0.14em] transition-colors',
                        isSelected
                          ? 'text-[var(--color-brand-red)]'
                          : 'text-[var(--color-muted)] group-hover:text-[var(--color-brand)]',
                      )}
                    >
                      {isSelected
                        ? 'Sedang Ditampilkan'
                        : 'Lihat Jenjang & Detail'}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Detail Panel matching the selected Kids & Teens track */}
            <div className="rounded-3xl border border-[var(--color-brand)]/12 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(35,50,69,0.12)] sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {selectedKidsProgram === 'apprentice' && (
                  <motion.div
                    key="detail-apprentice"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                    className="space-y-8"
                  >
                    <div className="border-b border-[var(--color-border)] pb-5">
                      <span className="inline-block rounded-xl bg-[var(--color-brand-accent)] px-4 py-1.5 font-editorial text-lg font-extrabold tracking-wide text-[var(--color-brand)] sm:text-xl">
                        {APPRENTICE_DETAILS.heading}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
                      {APPRENTICE_DETAILS.pillars.map((pillar) => (
                        <div
                          key={pillar.id}
                          className="flex flex-col items-center text-center"
                        >
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-brand-red)] shadow-sm">
                            {renderApprenticeIcon(pillar.iconKey)}
                          </div>
                          <h4 className="mt-3.5 font-editorial text-lg font-bold text-[var(--color-brand)] sm:text-xl">
                            {pillar.title}
                          </h4>
                          <div className="mt-3.5 flex w-full flex-1 items-center rounded-2xl bg-[var(--color-brand)] p-5 text-left text-sm leading-relaxed text-white/95 shadow-sm sm:p-6">
                            <p>{pillar.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {selectedKidsProgram === 'core' && (
                  <motion.div
                    key="detail-core"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                    className="space-y-8"
                  >
                    <div className="border-b border-[var(--color-border)] pb-5">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
                          Core Program · 4 - 6 SD
                        </p>
                        <h4 className="mt-1 font-editorial text-2xl font-bold text-[var(--color-brand)] sm:text-3xl">
                          {CORE_LEVELS_DETAILS.heading}
                        </h4>
                      </div>
                    </div>

                    {/* Ascending 3-Step Podium Progression */}
                    <div className="grid grid-cols-1 items-end gap-5 pt-4 sm:grid-cols-3 sm:gap-6">
                      {CORE_LEVELS_DETAILS.levels.map((lvl, index) => {
                        const heightClass =
                          index === 0
                            ? 'sm:min-h-[120px]'
                            : index === 1
                              ? 'sm:min-h-[168px]'
                              : 'sm:min-h-[216px]';

                        const surfaceStyle =
                          lvl.tone === 'navy'
                            ? 'bg-[#0b74de] text-white'
                            : lvl.tone === 'red'
                              ? 'bg-[#ee6a14] text-white'
                              : 'bg-[var(--color-brand-accent)] text-[var(--color-brand)]';

                        return (
                          <div
                            key={lvl.id}
                            className={cn(
                              'relative flex w-full flex-col items-center justify-center rounded-2xl p-6 text-center shadow-[0_14px_30px_-14px_rgba(35,50,69,0.22)]',
                              surfaceStyle,
                              heightClass,
                            )}
                          >
                            <p className="font-editorial text-2xl font-extrabold tracking-wide">
                              {lvl.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {selectedKidsProgram === 'orator' && (
                  <motion.div
                    key="detail-orator"
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                    className="space-y-8"
                  >
                    <div className="border-b border-[var(--color-border)] pb-5">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
                          Orator Program · SMP &amp; SMA
                        </p>
                        <h4 className="mt-1 font-editorial text-2xl font-bold text-[var(--color-brand)] sm:text-3xl">
                          {ORATOR_SOCIETY_DETAILS.heading}
                        </h4>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                      {/* 5 Key Focus Areas */}
                      <div className="space-y-3.5 lg:col-span-5">
                        {ORATOR_SOCIETY_DETAILS.focusAreas.map((focus) => (
                          <div
                            key={focus.id}
                            className="flex items-center gap-4 py-1.5"
                          >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-red)] shadow-sm">
                              {renderOratorIcon(focus.iconKey)}
                            </div>
                            <p className="font-editorial text-lg font-bold text-[var(--color-brand)] sm:text-xl">
                              {focus.title}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* 6-Rank Ascending Staircase Ladder: PRIVATE -> GENERAL */}
                      <div className="lg:col-span-7">
                        {/* Mobile & Tablet Horizontal Progressive Ranks (< lg) */}
                        <div className="space-y-2.5 lg:hidden">
                          {ORATOR_SOCIETY_DETAILS.ranks.map((rank, index) => {
                            const widthPct = 44 + index * 11;
                            const isLast =
                              index ===
                              ORATOR_SOCIETY_DETAILS.ranks.length - 1;
                            return (
                              <div
                                key={rank}
                                className="flex items-center gap-3"
                              >
                                <span className="w-6 shrink-0 font-editorial text-xs font-bold text-[var(--color-brand-red)]">
                                  0{index + 1}
                                </span>
                                <div className="min-w-0 flex-1 rounded-lg bg-[var(--color-surface-soft)] p-1">
                                  <div
                                    style={{ width: `${widthPct}%` }}
                                    className="flex items-center justify-between rounded-md border-l-4 border-[var(--color-brand-red)] bg-[var(--color-brand-accent)] px-3 py-1.5"
                                  >
                                    <span className="font-editorial text-xs font-extrabold text-[var(--color-brand)]">
                                      {rank}
                                    </span>
                                    {isLast && (
                                      <GraduationCap
                                        className="h-3.5 w-3.5 text-[var(--color-brand)]"
                                        strokeWidth={2}
                                      />
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}

                          {/* Bubbo Wisuda after GENERAL (< lg) */}
                          <div className="mt-3 flex items-center gap-4 rounded-2xl border border-[var(--color-brand-accent)]/60 bg-[var(--color-surface-soft)]/70 p-3.5">
                            <div className="relative h-20 w-24 shrink-0">
                              <Image
                                src="/images/programs/bubbo-wisuda.png"
                                alt="Bubbo Wisuda Orator Program"
                                fill
                                sizes="96px"
                                unoptimized
                                className="object-contain"
                              />
                            </div>
                            <div className="space-y-0.5">
                              <span className="inline-block rounded-full bg-[var(--color-brand-accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
                                Wisuda · After General
                              </span>
                              <p className="font-editorial text-base font-bold text-[var(--color-brand)]">
                                Wisuda Orator Program
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Desktop Rising 6-Step Staircase + Bubbo Wisuda Summit after GENERAL (lg+) */}
                        <div className="hidden grid-cols-7 items-end gap-2 lg:grid">
                          {ORATOR_SOCIETY_DETAILS.ranks.map((rank, index) => {
                            const heightPx = 56 + index * 20;
                            return (
                              <div
                                key={rank}
                                className="flex flex-col items-center gap-2"
                              >
                                <div className="w-full rounded-md border border-[var(--color-brand)]/15 bg-[#f7ead7] px-1 py-2 text-center shadow-xs">
                                  <span className="block font-editorial text-[10px] font-extrabold tracking-tight text-[var(--color-brand)]">
                                    {rank}
                                  </span>
                                </div>
                                <div
                                  style={{ height: `${heightPx}px` }}
                                  className="w-full rounded-t-md border-t-4 border-[var(--color-brand-red)] bg-[var(--color-brand-accent)]"
                                />
                              </div>
                            );
                          })}

                          {/* Bubbo Wisuda sitting atop summit stage directly after GENERAL */}
                          <div className="flex flex-col items-center gap-1.5">
                            <div className="relative h-24 w-24">
                              <Image
                                src="/images/programs/bubbo-wisuda.png"
                                alt="Bubbo Wisuda setelah General"
                                fill
                                sizes="96px"
                                unoptimized
                                className="object-contain object-bottom drop-shadow-sm"
                              />
                            </div>
                            <div className="flex h-[176px] w-full flex-col items-center justify-center rounded-t-md border-t-4 border-[var(--color-brand-red)] bg-[var(--color-brand)] px-1 text-center text-white shadow-sm">
                              <GraduationCap
                                className="mb-1 h-4 w-4 text-[var(--color-brand-accent)]"
                                strokeWidth={2}
                              />
                              <span className="font-editorial text-[10px] font-extrabold uppercase tracking-wider text-[var(--color-brand-accent)]">
                                WISUDA
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Contextual CTA for currently active Kids & Teens program */}
              <div className="mt-8 flex justify-end border-t border-[var(--color-border)] pt-6">
                <BranchConsultationButton
                  programLabel={`${activeKidsMeta.name} (${activeKidsMeta.gradeLabel})`}
                  className="smlone-hover-lift inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-accent)] px-5 text-xs font-bold text-[var(--color-brand)] hover:bg-[var(--color-brand-accent-hover)] sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Konsultasi {activeKidsMeta.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </BranchConsultationButton>
              </div>
            </div>
          </div>
        )}

        {/* TRACK 2: FOR PROFESSIONALS & ADULTS (Slide 2 — Deep Navy Band) */}
        {showAdultsTrack && (
          <div
            ref={adultsBandRef}
            data-story-anim
            className="rounded-[32px] bg-[var(--color-brand)] p-6 text-white shadow-[0_28px_60px_-24px_rgba(35,50,69,0.35)] sm:p-9 lg:p-12"
          >
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Narrative Column */}
              <div className="space-y-5 lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/75">
                  {PROGRAMS_OVERVIEW.brandTitle}
                </p>
                <h3 className="font-editorial text-2xl font-extrabold leading-tight tracking-wide text-[var(--color-brand-accent)] sm:text-3xl lg:text-[2rem]">
                  {PROFESSIONALS_ADULTS_TRACK.subtitle}
                </h3>
                <div className="h-[2px] w-full bg-white/85" />
                <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                  {PROFESSIONALS_ADULTS_TRACK.description}
                </p>

                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      'Halo SMLONE, saya ingin berkonsultasi mengenai program For Professionals & Adults (Speaking Arena / Corporate Training / Workshop / Private Mentoring).',
                      SITE_CONFIG.professionalWhatsappNumber,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="smlone-hover-lift inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-accent)] px-6 text-xs font-bold text-[var(--color-brand)] hover:bg-[var(--color-brand-accent-hover)] sm:w-auto"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Konsultasi Program Dewasa &amp; Korporasi</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>

              {/* Right 2x2 Official Adult & Corporate Program Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7">
                {PROFESSIONALS_ADULTS_TRACK.cards.map((card) => (
                  <a
                    key={card.id}
                    href={buildWhatsAppUrl(
                      `Halo SMLONE, saya ingin mengetahui informasi dan jadwal program ${card.name}.`,
                      SITE_CONFIG.professionalWhatsappNumber,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-3 rounded-2xl bg-white p-3.5 shadow-md transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl bg-[var(--color-surface-soft)]">
                      {card.image ? (
                        <Image
                          src={card.image}
                          alt={card.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 280px"
                          unoptimized
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[var(--color-brand)]/25 bg-[var(--color-surface-soft)] px-4 text-center">
                          <span className="inline-block h-[2px] w-7 bg-[var(--color-brand-accent)]" />
                          <p className="mt-2 font-editorial text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-brand)] sm:text-xs">
                            {card.photoNote ?? 'Foto segera diperbarui'}
                          </p>
                          <span className="mt-2 inline-block h-[2px] w-7 bg-[var(--color-brand-accent)]" />
                        </div>
                      )}
                    </div>
                    <div
                      style={{ backgroundColor: card.accentHex }}
                      className="flex min-h-[40px] w-full items-center justify-center rounded-lg px-3 text-center text-sm font-bold tracking-wide text-white transition-opacity group-hover:opacity-95"
                    >
                      {card.name}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </StoryScene>
  );
}
