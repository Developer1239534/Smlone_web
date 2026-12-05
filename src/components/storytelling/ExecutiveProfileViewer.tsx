'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { EASE_SMOOTH } from '@/components/ScrollReveal';
import { TrainerEngagementPanel } from '@/components/storytelling/TrainerEngagementPanel';
import type { FounderDetailedProfile } from '@/data/company';
import type { TrainerReactionState } from '@/hooks/useTrainerEngagement';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';

interface ExecutiveProfileViewerProps {
  profile: FounderDetailedProfile;
  showHonorific?: boolean;
  detailId?: string;
  reaction?: TrainerReactionState;
  onToggleLike?: () => void;
  onAddComment?: (author: string, text: string) => void;
  onClose: () => void;
}

/**
 * Custom non-boxy Luxury Editorial profile viewer revealed when pressing
 * a Founder or Trainer profile check button.
 * Reused uniformly across all SMLONE Founders and Trainers.
 */
export function ExecutiveProfileViewer({
  profile,
  showHonorific = true,
  detailId = 'executive-profile-detail',
  reaction,
  onToggleLike,
  onAddComment,
  onClose,
}: ExecutiveProfileViewerProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const portraitRef = React.useRef<HTMLDivElement>(null);
  const orgTimelineRef = React.useRef<HTMLOListElement>(null);
  const orgTimelineFillRef = React.useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        if (portraitRef.current) {
          gsap.fromTo(
            portraitRef.current,
            { y: 12 },
            {
              y: -12,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: portraitRef.current,
                start: 'top 92%',
                end: 'bottom 15%',
                scrub: 0.9,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        // Yellow scroll-activated beam and glowing dots on Organizational Experiences timeline
        if (orgTimelineRef.current && orgTimelineFillRef.current) {
          gsap.fromTo(
            orgTimelineFillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: orgTimelineRef.current,
                start: 'top 80%',
                end: 'bottom 58%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );

          const dots = orgTimelineRef.current.querySelectorAll<HTMLElement>(
            '[data-timeline-dot]',
          );
          dots.forEach((dot) => {
            gsap.fromTo(
              dot,
              {
                backgroundColor: '#f7f8fa',
                borderColor: '#233245',
                boxShadow: '0 0 0 0 rgba(255, 199, 0, 0)',
                scale: 1,
              },
              {
                backgroundColor: '#ffc700',
                borderColor: '#ffc700',
                boxShadow: '0 0 0 5px rgba(255, 199, 0, 0.25)',
                scale: 1.25,
                ease: 'none',
                scrollTrigger: {
                  trigger: dot,
                  start: 'top 78%',
                  end: 'top 58%',
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                },
              },
            );
          });
        }

        const sections = gsap.utils.toArray<HTMLElement>('[data-exec-section]');
        sections.forEach((sec) => {
          const items = sec.querySelectorAll<HTMLElement>('[data-exec-item]');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sec,
              start: 'top 90%',
              end: 'top 52%',
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            sec,
            { opacity: 0.2, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: 'none',
              force3D: true,
            },
            0,
          );

          if (items.length > 0) {
            tl.fromTo(
              items,
              { opacity: 0.15, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.07,
                ease: 'none',
                force3D: true,
              },
              0.1,
            );
          }
        });
      });
    },
    rootRef,
    [profile.fullTitleName],
  );

  return (
    <motion.div
      id={detailId}
      ref={rootRef}
      key={`${detailId}-${profile.fullTitleName}`}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: 10, transition: { duration: 0.2, ease: EASE_SMOOTH } }}
      transition={{ duration: 0.45, ease: EASE_SMOOTH }}
      className="mt-12 scroll-mt-[116px] border-t border-[var(--color-brand)]/15 pt-12 lg:mt-16 lg:pt-16"
    >
      {/* Open Editorial Masthead — Sculptural Arch Portrait & Flowing Identity */}
      <div className="relative grid grid-cols-1 items-center gap-10 pb-12 lg:grid-cols-12 lg:gap-16 lg:pb-16">
        <div
          ref={portraitRef}
          className="relative flex justify-center lg:col-span-4 lg:justify-start"
        >
          <div className="relative w-full max-w-[270px] lg:max-w-[300px]">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-3 -top-3 left-3 border border-[var(--color-brand-accent)]/75 ${
                profile.photoUrl
                  ? 'bottom-3 rounded-[36px]'
                  : 'bottom-4 rounded-t-full rounded-b-[32px]'
              }`}
            />
            {profile.photoUrl ? (
              <div className="relative aspect-square w-full overflow-hidden rounded-[36px] bg-white shadow-[0_18px_40px_rgba(35,50,69,0.08)]">
                <Image
                  src={profile.photoUrl}
                  alt={profile.fullTitleName}
                  fill
                  sizes="(max-width: 1024px) 270px, 300px"
                  unoptimized
                  className="object-contain bg-white"
                />
              </div>
            ) : (
              <div
                aria-label={`${profile.photoStatus} — ${profile.fullTitleName}`}
                className="relative flex aspect-[3/4] w-full flex-col items-center justify-center overflow-hidden rounded-t-full rounded-b-[32px] bg-gradient-to-b from-[var(--color-brand)]/[0.04] to-[var(--color-brand)]/[0.09] px-6 text-center"
              >
                <div className="h-12 w-[1px] bg-[var(--color-brand)]/25" />
                <p className="my-5 font-editorial text-xs font-bold tracking-[0.24em] text-[var(--color-brand)]">
                  {profile.photoStatus}
                </p>
                <div className="h-12 w-[1px] bg-[var(--color-brand)]/25" />
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 space-y-5 text-center lg:col-span-8 lg:text-left">
          <div className="mx-auto flex items-center justify-center gap-3 lg:mx-0 lg:justify-start">
            <span className="h-[2px] w-10 rounded-full bg-[var(--color-brand-accent)]" />
            <span className="font-editorial text-xs font-bold tracking-[0.22em] text-[var(--color-brand-red)]">
              {showHonorific
                ? `${profile.honorific} ${profile.shortName}`
                : profile.shortName}
            </span>
          </div>
          <div className="space-y-2">
            <h3 className="font-editorial text-[clamp(1.9rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[var(--color-brand)]">
              {profile.shortName}
            </h3>
            <p className="font-editorial text-base font-semibold tracking-[0.2em] text-[var(--color-brand-red)] sm:text-lg">
              {profile.credentialsLabel}
            </p>
          </div>
          {profile.youtubeUrl ? (
            <a
              href={profile.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 pt-1 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-brand)] sm:text-base"
            >
              <span className="underline decoration-[var(--color-brand-accent)]/70 underline-offset-4 group-hover:decoration-[var(--color-brand)]">
                {profile.instagramLabel}
              </span>
              <ExternalLink
                className="h-3.5 w-3.5 text-[var(--color-brand-red)] transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
          ) : (
            <p className="pt-1 text-sm tracking-wide text-[var(--color-muted)] sm:text-base">
              {profile.instagramLabel}
            </p>
          )}
        </div>
      </div>

      {/* Editorial Video Profile Showcase (when provided) */}
      {profile.youtubeEmbedUrl && (
        <section
          data-exec-section
          data-story-anim
          className="border-t border-[var(--color-brand)]/12 py-12 sm:py-14"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-4">
              <span className="font-editorial text-xs font-bold tracking-[0.24em] text-[var(--color-brand-red)]">
                YOUTUBE PROFILE
              </span>
              <h4 className="mt-2 font-editorial text-xl font-bold leading-snug text-[var(--color-brand)] sm:text-2xl">
                {profile.shortName}
              </h4>
            </div>

            <div className="min-w-0 lg:col-span-8">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 left-3 top-3 rounded-tl-[40px] rounded-tr-2xl rounded-bl-2xl rounded-br-[40px] border border-[var(--color-brand-accent)]/70 sm:-bottom-3 sm:-right-3"
                />
                <div
                  data-exec-item
                  data-story-anim
                  className="relative aspect-video w-full overflow-hidden rounded-tl-[40px] rounded-tr-2xl rounded-bl-2xl rounded-br-[40px] bg-[var(--color-brand)] shadow-[0_24px_60px_-20px_rgba(35,50,69,0.28)]"
                >
                  <iframe
                    src={profile.youtubeEmbedUrl}
                    title={`Video Profil ${profile.fullTitleName}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Continuous Open Luxury Editorial Sections */}
      <div id="executive-profile-content" className="space-y-12 sm:space-y-14">
        {profile.categories.map((category, index) => (
          <section
            key={category.id}
            data-exec-section
            data-story-anim
            className="border-t border-[var(--color-brand)]/12 pt-10 sm:pt-12"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-14">
              <div className="min-w-0 lg:col-span-4">
                <span className="font-editorial text-xs font-bold tracking-[0.24em] text-[var(--color-brand-red)]">
                  0{index + 1}
                </span>
                <h4 className="mt-2 font-editorial text-xl font-bold leading-snug text-[var(--color-brand)] sm:text-2xl">
                  {category.heading}
                </h4>
              </div>

              <div className="min-w-0 lg:col-span-8">
                {category.id === 'credentials' && (
                  <ul className="divide-y divide-[var(--color-brand)]/10">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        data-exec-item
                        data-story-anim
                        className="flex items-start gap-4 py-4 first:pt-0 last:pb-0 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {category.id === 'organizational' && (
                  <ol
                    ref={orgTimelineRef}
                    className="relative ml-2 space-y-6 pl-7 sm:pl-9"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-[var(--color-brand)]/15"
                    />
                    <span
                      ref={orgTimelineFillRef}
                      aria-hidden="true"
                      className="absolute bottom-2 left-0 top-2 w-[2px] origin-top scale-y-0 rounded-full bg-[var(--color-brand-accent)]"
                    />
                    {category.items.map((item) => (
                      <li
                        key={item}
                        data-exec-item
                        data-story-anim
                        className="relative text-sm leading-relaxed text-[var(--color-ink)] sm:text-base"
                      >
                        <span
                          data-timeline-dot
                          aria-hidden="true"
                          className="absolute -left-[32px] top-2 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-brand)] bg-[var(--color-surface)] sm:-left-[40px]"
                        />
                        {item}
                      </li>
                    ))}
                  </ol>
                )}

                {(category.id === 'accolades' || category.id === 'achievement') && (
                  <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                    {category.items.map((item, itemIdx) => (
                      <li
                        key={item}
                        data-exec-item
                        data-story-anim
                        className="relative flex items-baseline gap-4 border-b border-[var(--color-brand)]/10 pb-5 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base"
                      >
                        <span className="font-editorial text-2xl font-bold leading-none text-[var(--color-brand-accent)]">
                          0{itemIdx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {category.id === 'expertise' && (
                  <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        data-exec-item
                        data-story-anim
                        className="border-l-2 border-[var(--color-brand-accent)] pl-4 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {category.id === 'tag' && (
                  <div className="flex flex-wrap gap-2.5">
                    {category.items.map((tag) => (
                      <span
                        key={tag}
                        data-exec-item
                        data-story-anim
                        className="rounded-full bg-[var(--color-brand)]/[0.06] px-4 py-1.5 text-xs font-medium tracking-wide text-[var(--color-ink)] sm:text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}

        {reaction && onToggleLike && onAddComment && (
          <div className="pt-2">
            <TrainerEngagementPanel
              trainerName={`${showHonorific ? `${profile.honorific} ` : ''}${profile.shortName}`}
              reaction={reaction}
              onToggleLike={onToggleLike}
              onAddComment={onAddComment}
            />
          </div>
        )}

        <div className="flex justify-end border-t border-[var(--color-brand)]/10 pt-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold tracking-wide text-[var(--color-muted)] transition-colors hover:bg-[var(--color-brand)]/[0.05] hover:text-[var(--color-ink)]"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Tutup Profil</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
