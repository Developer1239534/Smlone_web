'use client';

import * as React from 'react';
import { Scale } from 'lucide-react';
import { COMPANY_PROFILE } from '@/data/company';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';
import { cn } from '@/lib/utils';

const RING_RADIUS = 128;
const VIEWBOX_CENTER = 180;
const STEP_ANGLE_DEG = 72;

// Regular upright pentagon vertices starting at top (-90deg), moving clockwise: T -> H -> R -> Q -> C
const NODE_POSITIONS = COMPANY_PROFILE.corePrinciples.map((_, index) => {
  const angleDeg = -90 + index * STEP_ANGLE_DEG;
  const angleRad = (angleDeg * Math.PI) / 180;
  const x = VIEWBOX_CENTER + RING_RADIUS * Math.cos(angleRad);
  const y = VIEWBOX_CENTER + RING_RADIUS * Math.sin(angleRad);
  return {
    leftPct: `${((x / 360) * 100).toFixed(2)}%`,
    topPct: `${((y / 360) * 100).toFixed(2)}%`,
    x,
    y,
  };
});

export function CoreValuesShowcase() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const dialRef = React.useRef<HTMLDivElement>(null);
  const timelineRef = React.useRef<HTMLDivElement>(null);
  const timelineFillRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const principles = COMPANY_PROFILE.corePrinciples;
  const activeItem = principles[activeIndex] ?? principles[0];

  // SVG stroke arc math for a 72deg highlight segment along r=128
  const circumference = 2 * Math.PI * RING_RADIUS;
  const segmentLength = circumference * (STEP_ANGLE_DEG / 360);
  // Rotate the active yellow arc so it centers on the selected node
  const dialRotation = activeIndex * STEP_ANGLE_DEG - 126;

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        if (dialRef.current) {
          gsap.fromTo(
            dialRef.current,
            { opacity: 0.25, y: 22, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: dialRef.current,
                start: 'top 90%',
                end: 'top 50%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (timelineRef.current && timelineFillRef.current) {
          gsap.fromTo(
            timelineFillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: timelineRef.current,
                start: 'top 80%',
                end: 'bottom 58%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          );

          const dots =
            timelineRef.current.querySelectorAll<HTMLElement>(
              '[data-principle-dot]',
            );
          dots.forEach((dot) => {
            gsap.fromTo(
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
                boxShadow: '0 0 0 5px rgba(255, 199, 0, 0.24)',
                scale: 1.2,
                ease: 'none',
                scrollTrigger: {
                  trigger: dot,
                  start: 'top 80%',
                  end: 'top 56%',
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                },
              },
            );
          });
        }

        const rows = gsap.utils.toArray<HTMLElement>('[data-principle-row]');
        rows.forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0.28, y: 16 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                end: 'top 62%',
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });
    },
    rootRef,
    [],
  );

  return (
    <div
      id="core-values"
      ref={rootRef}
      className="mt-14 scroll-mt-[112px] border-t border-[var(--color-brand)]/15 pt-12 lg:mt-16 lg:pt-16"
    >
      {/* Editorial Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--color-brand)]/10 pb-6 sm:flex-row sm:items-end lg:mb-12">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-red)]">
            Company Profile · {COMPANY_PROFILE.shortName}
          </p>
          <h3 className="font-editorial text-2xl font-bold text-[var(--color-brand)] sm:text-3xl lg:text-4xl">
            Core Values &amp; Principles
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-muted)]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-8 bg-[var(--color-brand-accent)]"
          />
          <span>{COMPANY_PROFILE.tagline}</span>
        </div>
      </div>

      {/* Interactive Orbital Dial (Left) + Non-Boxy Editorial Spine (Right) */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div
          ref={dialRef}
          data-story-anim
          className="flex flex-col items-center justify-center lg:col-span-5"
        >
          <div
            className="relative aspect-square w-full max-w-[330px] select-none sm:max-w-[370px]"
            aria-label="Diagram interaktif Core Values SMLONE: T H R Q C"
          >
            {/* Precision Concentric SVG Geometry */}
            <svg
              viewBox="0 0 360 360"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Soft yellow ambient aura behind orbital dial */}
              <circle
                cx={VIEWBOX_CENTER}
                cy={VIEWBOX_CENTER}
                r={148}
                fill="rgba(255, 199, 0, 0.05)"
              />

              {/* Subtle dashed inner guidance ring */}
              <circle
                cx={VIEWBOX_CENTER}
                cy={VIEWBOX_CENTER}
                r={96}
                fill="none"
                stroke="rgba(35, 50, 69, 0.14)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {/* Radial hairline spokes connecting medallion to each node */}
              {NODE_POSITIONS.map((pos, idx) => (
                <line
                  key={principles[idx].id}
                  x1={VIEWBOX_CENTER}
                  y1={VIEWBOX_CENTER}
                  x2={pos.x}
                  y2={pos.y}
                  stroke={
                    idx === activeIndex
                      ? 'rgba(177, 47, 23, 0.42)'
                      : 'rgba(35, 50, 69, 0.12)'
                  }
                  strokeWidth={idx === activeIndex ? '1.75' : '1'}
                />
              ))}

              {/* Base perimeter circle */}
              <circle
                cx={VIEWBOX_CENTER}
                cy={VIEWBOX_CENTER}
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(35, 50, 69, 0.15)"
                strokeWidth="1.5"
              />
            </svg>

            {/* Rotating golden highlight arc (CSS center-origin for uniform scaling) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
              style={{ transform: `rotate(${dialRotation}deg)` }}
            >
              <svg viewBox="0 0 360 360" className="h-full w-full">
                <circle
                  cx={VIEWBOX_CENTER}
                  cy={VIEWBOX_CENTER}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#ffc700"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={`${segmentLength} ${circumference}`}
                />
                <circle
                  cx={
                    VIEWBOX_CENTER +
                    RING_RADIUS * Math.cos((STEP_ANGLE_DEG * Math.PI) / 180)
                  }
                  cy={
                    VIEWBOX_CENTER +
                    RING_RADIUS * Math.sin((STEP_ANGLE_DEG * Math.PI) / 180)
                  }
                  r="4"
                  fill="#b12f17"
                />
              </svg>
            </div>

            {/* Center Mindset & Balance Medallion */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[var(--color-brand)] px-4 text-center text-white shadow-[0_18px_40px_rgba(35,50,69,0.22)] ring-4 ring-white sm:h-40 sm:w-40">
                <Scale
                  aria-hidden="true"
                  className="mb-1 h-4 w-4 text-[var(--color-brand-accent)]"
                  strokeWidth={1.75}
                />
                <span className="font-editorial text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--color-brand-accent)]">
                  0{activeIndex + 1} · VALUE
                </span>
                <p className="mt-0.5 font-editorial text-xl font-bold leading-tight text-white sm:text-2xl">
                  {activeItem.title}
                </p>
                <span className="mt-1.5 text-[10px] font-semibold tracking-[0.28em] text-white/60">
                  T·H·R·Q·C
                </span>
              </div>
            </div>

            {/* 5 Interactive Orbital Node Buttons */}
            {principles.map((item, idx) => {
              const pos = NODE_POSITIONS[idx];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${item.letter} — ${item.title}`}
                  aria-pressed={isActive}
                  style={{ left: pos.leftPct, top: pos.topPct }}
                  className={cn(
                    'absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-editorial text-lg font-bold transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] sm:h-14 sm:w-14 sm:text-xl',
                    isActive
                      ? 'z-10 scale-110 bg-[var(--color-brand-accent)] text-[var(--color-brand)] ring-4 ring-[var(--color-brand-accent)]/30 shadow-md'
                      : 'border border-[var(--color-brand)]/20 bg-white text-[var(--color-brand)] shadow-sm hover:border-[var(--color-brand-accent)] hover:bg-[var(--color-surface-soft)]',
                  )}
                >
                  {item.letter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Non-Boxy Vertical Manifesto List with Yellow Scroll Spine */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-9 lg:col-span-7">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[10px] top-4 w-[2px] -translate-x-1/2 rounded-full bg-[var(--color-brand)]/12 sm:left-[12px]"
          />
          <div
            ref={timelineFillRef}
            aria-hidden="true"
            className="absolute bottom-4 left-[10px] top-4 w-[2px] -translate-x-1/2 origin-top scale-y-0 rounded-full bg-[var(--color-brand-accent)] motion-reduce:scale-y-100 sm:left-[12px]"
          />

          <div className="divide-y divide-[var(--color-brand)]/10">
            {principles.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-principle-row
                  data-story-anim
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={cn(
                    'group relative block w-full py-4 text-left transition-colors duration-300 cursor-pointer first:pt-1 last:pb-1 sm:py-5',
                  )}
                >
                  <span
                    data-principle-dot
                    aria-hidden="true"
                    className={cn(
                      'absolute -left-[18px] top-[26px] h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 transition-transform duration-300 sm:-left-[24px] sm:top-[30px] sm:h-4 sm:w-4',
                      idx === 0 && '!top-[12px] sm:!top-[14px]',
                      isActive
                        ? 'scale-[1.15] border-[var(--color-brand-accent)] bg-[var(--color-brand-accent)]'
                        : 'border-[var(--color-brand)] bg-white',
                    )}
                  />

                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span
                      className={cn(
                        'font-editorial text-xl font-bold leading-none transition-colors sm:text-2xl',
                        isActive
                          ? 'text-[var(--color-brand-red)]'
                          : 'text-[var(--color-brand)]/35 group-hover:text-[var(--color-brand)]/70',
                      )}
                    >
                      {item.letter}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2.5">
                        <h4
                          className={cn(
                            'font-editorial text-lg font-bold transition-colors sm:text-xl',
                            isActive
                              ? 'text-[var(--color-brand)]'
                              : 'text-[var(--color-brand)]/85 group-hover:text-[var(--color-brand)]',
                          )}
                        >
                          {item.title}
                        </h4>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="inline-block h-1.5 w-6 rounded-full bg-[var(--color-brand-accent)]"
                          />
                        )}
                      </div>

                      <p
                        className={cn(
                          'text-sm leading-relaxed transition-colors sm:text-[15px]',
                          isActive
                            ? 'text-[var(--color-ink)]'
                            : 'text-[var(--color-muted)] group-hover:text-[var(--color-ink)]/85',
                        )}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
