'use client';

import * as React from 'react';
import Image from 'next/image';
import { AnimatePresence } from 'framer-motion';
import { ArrowDown, ExternalLink } from 'lucide-react';
import { CoreValuesShowcase } from '@/components/storytelling/CoreValuesShowcase';
import { ExecutiveProfileViewer } from '@/components/storytelling/ExecutiveProfileViewer';
import { TrainerEngagementPanel } from '@/components/storytelling/TrainerEngagementPanel';
import {
  COMPANY_PROFILE,
  type FounderDetailedProfile,
} from '@/data/company';
import {
  STORY_MEDIA_QUERIES,
  scheduleScrollTriggerRefresh,
  useStorytelling,
} from '@/hooks/useStorytelling';
import { useTrainerEngagement } from '@/hooks/useTrainerEngagement';
import { cn } from '@/lib/utils';

const CHAPTERS = [
  { id: 'vision', number: '01', label: 'Visi SMLONE', overline: 'Vision' },
  { id: 'mission', number: '02', label: 'Misi SMLONE', overline: 'Mission' },
  {
    id: 'founders',
    number: '03',
    label: 'Tim Pendiri SMLONE',
    overline: 'The Founders',
  },
] as const;

export function StoryOurApproach() {
  const scopeRef = React.useRef<HTMLDivElement>(null);
  const pinColumnRef = React.useRef<HTMLDivElement>(null);
  const trackColumnRef = React.useRef<HTMLDivElement>(null);
  const progressFillRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [selectedProfile, setSelectedProfile] =
    React.useState<FounderDetailedProfile | null>(null);
  const { getReaction, toggleLike, addComment } = useTrainerEngagement();

  const handleCheckProfile = (profile: FounderDetailedProfile) => {
    const isSame = selectedProfile?.fullTitleName === profile.fullTitleName;
    if (isSame) {
      setSelectedProfile(null);
      scheduleScrollTriggerRefresh(420);
      return;
    }

    setSelectedProfile(profile);
    scheduleScrollTriggerRefresh(560);
    window.setTimeout(() => {
      const target = document.getElementById('trainer-profile-detail');
      if (!target) return;
      const isReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      target.scrollIntoView({
        behavior: isReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 110);
  };

  const handleCloseProfile = () => {
    setSelectedProfile(null);
    scheduleScrollTriggerRefresh(420);
    const directory = document.getElementById('trainer-smlone');
    if (directory) {
      const isReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      directory.scrollIntoView({
        behavior: isReduced ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  };

  useStorytelling(
    ({ gsap, ScrollTrigger, mm }) => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-approach-card]');

      // Desktop & Laptop: pin left narrative guide while right chapter cards scroll
      mm.add(STORY_MEDIA_QUERIES.desktopAndLaptop, () => {
        if (pinColumnRef.current && trackColumnRef.current) {
          ScrollTrigger.create({
            trigger: trackColumnRef.current,
            start: 'top 116px',
            end: () => {
              const trackHeight = trackColumnRef.current?.offsetHeight ?? 0;
              const pinHeight = pinColumnRef.current?.offsetHeight ?? 0;
              const travel = Math.max(trackHeight - pinHeight, 80);
              return `+=${travel}`;
            },
            pin: pinColumnRef.current,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
        }

        if (progressFillRef.current && trackColumnRef.current) {
          gsap.fromTo(
            progressFillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: trackColumnRef.current,
                start: 'top 55%',
                end: 'bottom 65%',
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        cards.forEach((card, index) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 58%',
            end: 'bottom 42%',
            invalidateOnRefresh: true,
            onEnter: () => setActiveIndex(index),
            onEnterBack: () => setActiveIndex(index),
          });

          gsap.fromTo(
            card,
            { opacity: 0.4, y: 18 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 58%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });

      // Tablet & Mobile: bidirectional smooth scroll reveal
      mm.add(STORY_MEDIA_QUERIES.tabletAndDown, () => {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.45, y: 14 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 64%',
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });
    },
    scopeRef,
    [],
  );

  const jumpToChapter = (chapterId: string) => {
    const el = document.getElementById(`approach-${chapterId}`);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <div
      ref={scopeRef}
      className="border-t border-[var(--color-border)] pt-12 lg:pt-16"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Pinned Narrative Chapter Rail on Desktop/Laptop (Right Column) */}
        <div className="min-w-0 lg:order-2 lg:col-span-5">
          <div ref={pinColumnRef} className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-editorial text-2xl font-bold leading-tight text-[var(--color-ink)] sm:text-3xl">
                Visi dan Misi SMLONE
              </h3>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-red)]">
                Making You, Better You
              </p>
            </div>

            <div className="relative pl-5">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-[var(--color-border)]"
              />
              <div
                ref={progressFillRef}
                aria-hidden="true"
                className="absolute bottom-2 left-0 top-2 hidden w-[2px] origin-top scale-y-0 rounded-full bg-[var(--color-brand-red)] lg:block"
              />
              <div className="space-y-2.5">
                {CHAPTERS.map((chapter, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => jumpToChapter(chapter.id)}
                      className={cn(
                        'flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2 text-left transition-colors cursor-pointer',
                        isActive
                          ? 'bg-[var(--color-surface-soft)] text-[var(--color-ink)]'
                          : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            'font-editorial text-xs font-bold tracking-wider',
                            isActive
                              ? 'text-[var(--color-brand-red)]'
                              : 'text-[var(--color-muted)]/70',
                          )}
                        >
                          {chapter.number}
                        </span>
                        <span className="text-sm font-semibold">
                          {chapter.label}
                        </span>
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]/70">
                        {chapter.overline}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Narrative Stages (Left Column on Desktop/Laptop) */}
        <div
          ref={trackColumnRef}
          className="min-w-0 space-y-6 lg:order-1 lg:col-span-7 lg:space-y-8"
        >
          {/* Stage 01: Vision */}
          <article
            id="approach-vision"
            data-approach-card
            data-story-anim
            data-active={activeIndex === 0}
            className="story-chapter-card rounded-3xl border border-[var(--color-border)] bg-white p-6 sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
              01 · Vision
            </p>
            <h4 className="mt-2 font-editorial text-2xl font-bold text-[var(--color-ink)]">
              Visi SMLONE
            </h4>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {COMPANY_PROFILE.visions.map((vision) => (
                <li key={vision}>{vision}</li>
              ))}
            </ol>
          </article>

          {/* Stage 02: Mission */}
          <article
            id="approach-mission"
            data-approach-card
            data-story-anim
            data-active={activeIndex === 1}
            className="story-chapter-card rounded-3xl border border-[var(--color-border)] bg-white p-6 sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
              02 · Mission
            </p>
            <h4 className="mt-2 font-editorial text-2xl font-bold text-[var(--color-ink)]">
              Misi SMLONE
            </h4>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {COMPANY_PROFILE.missions.map((mission) => (
                <li key={mission}>{mission}</li>
              ))}
            </ol>
          </article>

          {/* Stage 03: The Founders */}
          <article
            id="approach-founders"
            data-approach-card
            data-story-anim
            data-active={activeIndex === 2}
            className="story-chapter-card rounded-3xl border border-[var(--color-border)] bg-white p-6 sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
              03 · The Founders
            </p>
            <h4 className="mt-2 font-editorial text-2xl font-bold text-[var(--color-ink)]">
              Tim Pendiri SMLONE
            </h4>
            <div className="mt-4 divide-y divide-[var(--color-border)]">
              {COMPANY_PROFILE.founders.map((founder) => (
                <div
                  key={founder.name}
                  className="py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <p className="font-bold text-[var(--color-ink)]">
                      {founder.name}
                    </p>
                    {founder.position && (
                      <span className="font-editorial text-xs font-bold tracking-[0.14em] text-[var(--color-brand-red)]">
                        {founder.position}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
                    {founder.roles.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>

      {/* Core Values & Principles — T · H · R · Q · C Editorial Dial & Spine */}
      <CoreValuesShowcase />

      {/* Trainer SMLONE (With Miss / Sir Profiles + 4 Ready Slots) */}
      <div
        id="trainer-smlone"
        className="mt-14 border-t border-[var(--color-brand)]/15 pt-12 lg:mt-16 lg:pt-14"
      >
        <div className="mb-8 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
            Tim Pengajar Resmi
          </p>
          <h3 className="font-editorial text-2xl font-bold text-[var(--color-brand)] sm:text-3xl">
            Trainer SMLONE
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {COMPANY_PROFILE.founders.map((founder) => {
            const detail = founder.detailedProfile;
            if (!detail) return null;
            const isActive =
              selectedProfile?.fullTitleName === detail.fullTitleName;

            return (
              <div
                key={`trainer-${detail.fullTitleName}`}
                className="flex flex-col justify-between gap-5 border-l-2 border-[var(--color-brand-accent)] pl-5"
              >
                <div className="space-y-3">
                  {detail.photoUrl && (
                    <div className="relative h-24 w-24 overflow-hidden rounded-full bg-white ring-2 ring-[var(--color-brand-accent)]/80 ring-offset-2 ring-offset-[var(--color-surface)] shadow-sm sm:h-28 sm:w-28">
                      <Image
                        src={detail.photoUrl}
                        alt={detail.fullTitleName}
                        fill
                        sizes="(max-width: 640px) 96px, 112px"
                        unoptimized
                        className="origin-top scale-[1.12] object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    <p className="font-editorial text-base font-bold tracking-[0.14em] text-[var(--color-brand-red)] sm:text-lg">
                      {detail.honorific} {detail.shortName}
                    </p>
                  </div>
                  {detail.youtubeUrl ? (
                    <a
                      href={detail.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-brand)] sm:text-sm"
                    >
                      <span className="underline decoration-[var(--color-brand-accent)]/70 underline-offset-4 group-hover:decoration-[var(--color-brand)]">
                        {detail.instagramLabel}
                      </span>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 text-[var(--color-brand-red)] transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </a>
                  ) : (
                    <p className="text-xs text-[var(--color-muted)] sm:text-sm">
                      {detail.instagramLabel}
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => handleCheckProfile(detail)}
                    aria-expanded={isActive}
                    aria-controls="trainer-profile-detail"
                    className={cn(
                      'group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)] focus-visible:ring-offset-2 sm:text-sm',
                      isActive
                        ? 'border-[var(--color-brand-accent)] bg-[var(--color-brand-accent)] text-[var(--color-brand)] shadow-sm'
                        : 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-deep)] hover:shadow-[0_12px_28px_-12px_rgba(35,50,69,0.45)]',
                    )}
                  >
                    <span>{detail.buttonLabel}</span>
                    <ArrowDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-300',
                        isActive
                          ? 'rotate-180 text-[var(--color-brand)]'
                          : 'text-[var(--color-brand-accent)] group-hover:translate-y-0.5',
                      )}
                      strokeWidth={1.75}
                    />
                  </button>

                  <TrainerEngagementPanel
                    trainerName={`${detail.honorific} ${detail.shortName}`}
                    reaction={getReaction(detail.fullTitleName)}
                    onToggleLike={() => toggleLike(detail.fullTitleName)}
                    onAddComment={(author, text) =>
                      addComment(detail.fullTitleName, author, text)
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>

        <AnimatePresence initial={false} mode="wait">
          {selectedProfile && (
            <ExecutiveProfileViewer
              key={`trainer-${selectedProfile.fullTitleName}`}
              profile={selectedProfile}
              showHonorific
              detailId="trainer-profile-detail"
              reaction={getReaction(selectedProfile.fullTitleName)}
              onToggleLike={() => toggleLike(selectedProfile.fullTitleName)}
              onAddComment={(author, text) =>
                addComment(selectedProfile.fullTitleName, author, text)
              }
              onClose={handleCloseProfile}
            />
          )}
        </AnimatePresence>

        <div className="mt-12 border-t border-[var(--color-brand)]/10 pt-10">
          <div className="mb-7 space-y-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-red)]">
              Certified Trainers
            </p>
            <h4 className="font-editorial text-xl font-bold text-[var(--color-brand)] sm:text-2xl">
              Tim Trainer SMLONE
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_PROFILE.trainers.map((trainer) => (
              <div
                key={trainer.id}
                className="flex flex-col justify-between gap-4 border-l-2 border-[var(--color-brand-accent)]/75 pl-5"
              >
                <div className="space-y-3">
                  <div className="relative h-24 w-24 overflow-hidden rounded-full bg-white ring-2 ring-[var(--color-brand)]/15 ring-offset-2 ring-offset-[var(--color-surface)] shadow-sm sm:h-28 sm:w-28">
                    <Image
                      src={trainer.photoUrl}
                      alt={trainer.fullName}
                      fill
                      sizes="(max-width: 640px) 96px, 112px"
                      unoptimized
                      className="origin-top scale-[1.08] object-cover object-top"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-brand-red)]">
                      {trainer.honorific} · Certified Trainer
                    </p>
                    <p className="font-editorial text-base font-bold leading-snug text-[var(--color-brand)] sm:text-lg">
                      {trainer.name}
                    </p>
                    <p className="text-xs font-semibold tracking-wide text-[var(--color-muted)]">
                      {trainer.credentials}
                    </p>
                  </div>
                </div>

                <TrainerEngagementPanel
                  trainerName={`${trainer.honorific} ${trainer.name}`}
                  reaction={getReaction(trainer.fullName)}
                  onToggleLike={() => toggleLike(trainer.fullName)}
                  onAddComment={(author, text) =>
                    addComment(trainer.fullName, author, text)
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

