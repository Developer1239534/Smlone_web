'use client';

import * as React from 'react';
import Image from 'next/image';
import { SectionHeading } from '@/components/SectionHeading';
import { StoryOurApproach } from '@/components/storytelling/StoryOurApproach';
import { StoryScene } from '@/components/storytelling/StoryScene';
import { COMPANY_PROFILE } from '@/data/company';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';

export function AboutSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const bgRef = React.useRef<HTMLDivElement>(null);

  useStorytelling(
    ({ gsap, ScrollTrigger, mm }) => {
      // Text and core value pillars appear first, followed by the building backdrop,
      // replaying smoothly in both downward and upward scroll directions.
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        let activeTl: gsap.core.Timeline | null = null;

        const playSequence = (fromY: number, bgFromY: number) => {
          activeTl?.kill();
          const tl = gsap.timeline();

          tl.fromTo(
            '[data-about-copy]',
            { opacity: 0, y: fromY },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power2.out',
              force3D: true,
              overwrite: 'auto',
            },
            0,
          ).fromTo(
            '[data-about-value]',
            { opacity: 0, y: Math.round(fromY * 0.85) },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: 'power2.out',
              force3D: true,
              overwrite: 'auto',
            },
            0.22,
          );

          if (bgRef.current) {
            tl.fromTo(
              bgRef.current,
              { opacity: 0, y: bgFromY },
              {
                opacity: 1,
                y: 0,
                duration: 0.95,
                ease: 'power2.out',
                force3D: true,
                overwrite: 'auto',
              },
              0.38,
            );
          }

          activeTl = tl;
        };

        gsap.set('[data-about-copy], [data-about-value]', { opacity: 0 });
        if (bgRef.current) gsap.set(bgRef.current, { opacity: 0 });

        ScrollTrigger.create({
          trigger: '[data-about-band]',
          start: 'top 84%',
          end: 'bottom 8%',
          invalidateOnRefresh: true,
          onEnter: () => playSequence(18, 20),
          onEnterBack: () => playSequence(-18, -20),
          onLeave: () => {
            activeTl?.kill();
            gsap.to('[data-about-copy], [data-about-value]', {
              opacity: 0,
              duration: 0.25,
              ease: 'power2.in',
              overwrite: 'auto',
            });
            if (bgRef.current) {
              gsap.to(bgRef.current, {
                opacity: 0,
                duration: 0.25,
                ease: 'power2.in',
                overwrite: 'auto',
              });
            }
          },
          onLeaveBack: () => {
            activeTl?.kill();
            gsap.to('[data-about-copy], [data-about-value]', {
              opacity: 0,
              y: 12,
              duration: 0.35,
              ease: 'power2.in',
              overwrite: 'auto',
            });
            if (bgRef.current) {
              gsap.to(bgRef.current, {
                opacity: 0,
                y: 16,
                duration: 0.35,
                ease: 'power2.in',
                overwrite: 'auto',
              });
            }
          },
        });
      });
    },
    sectionRef,
    [],
  );

  return (
    <StoryScene
      ref={sectionRef}
      id="about"
      sceneNumber="02"
      seam="navy-to-light"
      className="bg-[var(--color-surface)]"
    >
      {/* Architectural Building Background Layer behind About SMLONE Intro */}
      <div
        data-about-band
        className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      >
        <div
          ref={bgRef}
          aria-hidden="true"
          data-story-anim
          className="pointer-events-none absolute inset-0"
        >
          <div className="relative mx-auto h-full w-full max-w-[1440px]">
            <div className="relative ml-auto h-full w-full sm:w-[70%] lg:w-[60%]">
              <Image
                src="/images/building/smlone-about-building.webp"
                alt=""
                fill
                unoptimized
                className="object-contain object-bottom opacity-45 contrast-[1.08] saturate-[1.06] sm:object-right-bottom sm:opacity-85 lg:opacity-95"
              />
            </div>
          </div>
          {/* Left-weighted readability wash leaving right building crisp and prominent */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-surface)]/88 via-[var(--color-surface)]/75 to-[var(--color-surface)]/82 sm:bg-gradient-to-r sm:from-[var(--color-surface)] sm:via-[var(--color-surface)]/75 sm:via-50% sm:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--color-surface)]/90 to-transparent" />
        </div>

        <div className="smlone-container relative z-10 space-y-10">
          <div data-about-copy-wrap className="max-w-xl space-y-6">
            <div data-about-copy data-story-anim>
              <SectionHeading
                overline="About SMLONE"
                title="Membangun Keahlian, Karakter, dan Kepercayaan Diri."
              />
            </div>

            <div data-about-copy data-story-anim className="space-y-3 pt-1">
              <p className="font-editorial text-sm font-bold tracking-[0.12em] text-[var(--color-ink)] uppercase sm:text-base">
                {COMPANY_PROFILE.aboutLabel}
              </p>
              <div
                aria-hidden="true"
                className="h-px w-full max-w-[58ch] bg-[var(--color-brand-red)]/40"
              />
            </div>

            {COMPANY_PROFILE.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                data-about-copy
                data-story-anim
                className="body-text max-w-[58ch] leading-[1.78] text-[var(--color-ink)]/85"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div
            data-about-values-wrap
            className="flex flex-wrap items-center gap-x-10 gap-y-4 pt-4"
          >
            {COMPANY_PROFILE.values.map((value, idx) => (
              <div
                key={value.title}
                data-about-value
                data-story-anim
                className="flex min-w-0 items-center gap-2.5 border-l-2 border-[var(--color-brand-accent)] pl-3.5"
              >
                <span className="font-editorial text-[11px] font-bold tracking-[0.2em] text-[var(--color-brand)]/55">
                  0{idx + 1}
                </span>
                <p className="font-editorial text-sm font-bold tracking-[0.16em] text-[var(--color-brand-red)]">
                  {value.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scene 03: Pinned Vision, Mission & Founders Editorial Journey */}
      <div className="smlone-container pt-6 pb-20 sm:pt-8 sm:pb-24 lg:pb-28">
        <StoryOurApproach />
      </div>
    </StoryScene>
  );
}
