'use client';

import * as React from 'react';
import Image from 'next/image';
import { SectionHeading } from '@/components/SectionHeading';
import { PORTFOLIO_COMPANIES, type PortfolioCompany } from '@/data/portfolio';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';
import { cn } from '@/lib/utils';

const TOP_ROW_COMPANIES = PORTFOLIO_COMPANIES.slice(0, 8);
const BOTTOM_ROW_COMPANIES = PORTFOLIO_COMPANIES.slice(8);

function MarqueeTrack({
  items,
  direction,
}: {
  items: PortfolioCompany[];
  direction: 'left' | 'right';
}) {
  const repeated = React.useMemo(() => {
    const half = [...items, ...items];
    return [...half, ...half].map((item, idx) => ({
      item,
      isClone: idx >= items.length,
    }));
  }, [items]);

  return (
    <div className="relative overflow-hidden py-2">
      {/* Soft edge fade gradients matching pure white canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24"
      />

      <div
        className={cn(
          'flex w-max items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-4',
          direction === 'left'
            ? 'portfolio-track-left'
            : 'portfolio-track-right',
        )}
      >
        {repeated.map(({ item, isClone }, index) => (
          <div
            key={`${item.id}-${isClone ? 'clone' : 'orig'}-${index}`}
            aria-hidden={isClone}
            title={item.name}
            className={cn(
              'group relative flex h-20 w-[180px] shrink-0 items-center justify-center px-5 transition-transform duration-300 hover:-translate-y-0.5 sm:h-24 sm:w-[228px] sm:px-7',
              isClone && 'motion-reduce:hidden',
            )}
          >
            <div className="relative h-12 w-full max-w-[165px] sm:h-14">
              <Image
                src={item.logo}
                alt={isClone ? '' : item.name}
                fill
                sizes="(max-width: 640px) 150px, 180px"
                unoptimized
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[var(--color-brand-accent)] transition-all duration-300 group-hover:w-10"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const headingRef = React.useRef<HTMLDivElement>(null);
  const marqueeRef = React.useRef<HTMLDivElement>(null);

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        if (headingRef.current) {
          gsap.fromTo(
            headingRef.current,
            { opacity: 0.35, y: 16 },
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

        if (marqueeRef.current) {
          gsap.fromTo(
            marqueeRef.current,
            { opacity: 0.3, y: 18 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: marqueeRef.current,
                start: 'top 92%',
                end: 'top 60%',
                scrub: 0.75,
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

  return (
    <section
      ref={sectionRef}
      id="portfolios"
      aria-labelledby="portfolios-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle top seam transition from Programs off-white band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[var(--color-surface-soft)] to-transparent"
      />

      <div className="smlone-container mb-10 sm:mb-12">
        <div
          ref={headingRef}
          id="portfolios-heading"
          data-story-anim
          className="flex flex-col items-start justify-between gap-5 border-b border-[var(--color-brand)]/12 pb-6 sm:flex-row sm:items-end"
        >
          <SectionHeading
            overline="Corporate & Institutional Partners"
            title="Portfolios of Companies"
          />
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-muted)]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 bg-[var(--color-brand-accent)]"
            />
            <span>Trusted By Leading Organizations</span>
          </div>
        </div>
      </div>

      {/* Dual counter-moving seamless marquee rows (left <-> right, pauses on hover) */}
      <div ref={marqueeRef} data-story-anim className="portfolio-marquee space-y-4">
        <MarqueeTrack items={TOP_ROW_COMPANIES} direction="left" />
        <MarqueeTrack items={BOTTOM_ROW_COMPANIES} direction="right" />
      </div>
    </section>
  );
}
