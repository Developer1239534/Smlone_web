'use client';

import * as React from 'react';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';

const MILESTONES = [
  {
    year: '2018',
    description:
      'PT. SMLONE INDONESIA was established as a melting pot for professional trainers and coaches with 10+ years of practical experience.',
  },
  {
    year: '2019',
    description:
      'Expanded training territory to 5 major cities in Indonesia and became training partners with multinational companies.',
  },
  {
    year: '2021',
    description:
      'Reached 10K+ program alumni across Indonesia, Malaysia, Hong Kong, New Zealand, and Singapore.',
  },
  {
    year: '2023',
    description:
      'Delivered over 100 corporate training programs across various industries and company sizes.',
  },
  {
    year: '2024',
    description: 'Established three official company branches in Medan City.',
  },
] as const;

export function MilestonesSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const timelineRef = React.useRef<HTMLDivElement>(null);

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        if (!timelineRef.current) return;

        const rows =
          timelineRef.current.querySelectorAll<HTMLElement>(
            '[data-milestone-row]',
          );
        rows.forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0.3, y: 12 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: row,
                start: 'top 90%',
                end: 'top 64%',
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        // Smooth sequential yellow glow down dots & vertical segments as page scrolls
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 78%',
            end: 'bottom 58%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        rows.forEach((row) => {
          const dot = row.querySelector<HTMLElement>('[data-milestone-dot]');
          const segment = row.querySelector<HTMLElement>(
            '[data-milestone-segment]',
          );

          if (dot) {
            tl.fromTo(
              dot,
              {
                backgroundColor: '#ffffff',
                borderColor: '#233245',
                boxShadow: '0 0 0 0 rgba(255, 199, 0, 0)',
                scale: 1,
              },
              {
                backgroundColor: '#ffc700',
                borderColor: '#ffc700',
                boxShadow: '0 0 0 5px rgba(255, 199, 0, 0.25)',
                scale: 1.2,
                duration: 0.35,
                ease: 'none',
                force3D: true,
              },
            );
          }

          if (segment) {
            tl.fromTo(
              segment,
              { scaleY: 0 },
              {
                scaleY: 1,
                duration: 0.65,
                ease: 'none',
                force3D: true,
              },
            );
          }
        });
      });
    },
    sectionRef,
    [],
  );

  return (
    <section
      ref={sectionRef}
      id="milestones"
      aria-labelledby="milestones-heading"
      className="border-t border-[var(--color-brand)]/10 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="smlone-container">
        <div className="mx-auto max-w-3xl space-y-12 sm:space-y-14">
          {/* Clean Minimal Section Header */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-red)]">
              COMPANY PROFILE · SMLONE
            </p>
            <h2
              id="milestones-heading"
              className="section-title font-editorial font-bold text-[var(--color-brand)]"
            >
              Our Milestones
            </h2>
            <p className="body-text max-w-xl text-[var(--color-muted)]">
              A journey of growth, experience, and impact from 2018 to 2024.
            </p>
          </div>

          {/* Clean Minimal Vertical Timeline with Smooth Yellow Scroll Activation */}
          <div ref={timelineRef} className="relative">
            {MILESTONES.map((item, index) => {
              const isLast = index === MILESTONES.length - 1;
              return (
                <div
                  key={item.year}
                  data-milestone-row
                  data-story-anim
                  className="group relative flex items-start gap-6 sm:gap-10"
                >
                  {/* Year Column */}
                  <div className="w-16 shrink-0 pt-0.5 text-right sm:w-20">
                    <span className="font-editorial text-xl font-bold tracking-tight text-[var(--color-brand)] sm:text-2xl">
                      {item.year}
                    </span>
                  </div>

                  {/* Thin Connecting Vertical Line + Yellow Scrub Fill + Circular Marker */}
                  <div className="relative flex flex-col items-center self-stretch">
                    <span
                      data-milestone-dot
                      aria-hidden="true"
                      className="mt-2 h-3 w-3 shrink-0 rounded-full border-2 border-[var(--color-brand)] bg-white"
                    />
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="relative my-1.5 w-[2px] flex-1 overflow-hidden rounded-full bg-[var(--color-brand)]/14"
                      >
                        <div
                          data-milestone-segment
                          className="absolute inset-0 origin-top scale-y-0 rounded-full bg-[var(--color-brand-accent)] motion-reduce:scale-y-100"
                        />
                      </div>
                    )}
                  </div>

                  {/* Description Beside Year */}
                  <div
                    className={
                      isLast
                        ? 'min-w-0 flex-1 pt-0.5'
                        : 'min-w-0 flex-1 pb-10 pt-0.5 sm:pb-12'
                    }
                  >
                    <p className="text-sm leading-relaxed text-[var(--color-muted)] transition-colors duration-200 group-hover:text-[var(--color-ink)] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
