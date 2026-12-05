'use client';

import * as React from 'react';
import { ExternalLink, PlayCircle } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import {
  CORPORATE_VIDEO_PLAYLISTS,
  CORPORATE_VIDEO_SECTION,
  type CorporateVideoCategoryId,
} from '@/data/videos';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';
import { cn } from '@/lib/utils';

export function CorporateVideoSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] =
    React.useState<CorporateVideoCategoryId>('corporate-video');

  const activePlaylist =
    CORPORATE_VIDEO_PLAYLISTS.find((item) => item.id === activeId) ??
    CORPORATE_VIDEO_PLAYLISTS[0];

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        if (!contentRef.current) return;

        gsap.fromTo(
          contentRef.current,
          { opacity: 0.35, y: 18 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 90%',
              end: 'top 62%',
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    sectionRef,
    [],
  );

  return (
    <section
      ref={sectionRef}
      id="corporate-video"
      aria-labelledby="corporate-video-heading"
      className="border-t border-[var(--color-brand)]/10 bg-[var(--color-surface-soft)] py-20 sm:py-24 lg:py-28"
    >
      <div className="smlone-container">
        <div
          ref={contentRef}
          data-story-anim
          className="mx-auto max-w-5xl space-y-10 sm:space-y-12"
        >
          {/* Section Header */}
          <div id="corporate-video-heading">
            <SectionHeading
              overline={CORPORATE_VIDEO_SECTION.sectionName}
              title={CORPORATE_VIDEO_SECTION.heading}
              description={CORPORATE_VIDEO_SECTION.description}
              align="center"
            />
          </div>

          {/* Playlist Category Tabs */}
          <div
            role="tablist"
            aria-label="Kategori Corporate Video SMLONE"
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {CORPORATE_VIDEO_PLAYLISTS.map((category) => {
              const isSelected = category.id === activePlaylist.id;
              return (
                <button
                  key={category.id}
                  id={`video-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="corporate-video-player-panel"
                  onClick={() => setActiveId(category.id)}
                  className={cn(
                    'inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)] focus-visible:ring-offset-2 sm:px-6 sm:text-sm',
                    isSelected
                      ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white shadow-[0_10px_24px_-12px_rgba(35,50,69,0.5)]'
                      : 'border-[var(--color-border)] bg-white text-[var(--color-ink)]/80 hover:border-[var(--color-brand)]/35 hover:text-[var(--color-ink)]',
                  )}
                >
                  <PlayCircle
                    className={cn(
                      'h-4 w-4 shrink-0',
                      isSelected
                        ? 'text-[var(--color-brand-accent)]'
                        : 'text-[var(--color-brand-red)]',
                    )}
                    strokeWidth={1.85}
                  />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Main 16:9 Responsive Playlist Player */}
          <div
            id="corporate-video-player-panel"
            role="tabpanel"
            aria-labelledby={`video-tab-${activePlaylist.id}`}
            className="overflow-hidden rounded-2xl border border-[var(--color-brand)]/10 bg-white shadow-[0_24px_60px_-28px_rgba(35,50,69,0.2)] sm:rounded-3xl"
          >
            <div className="relative aspect-video w-full bg-[var(--color-brand)]">
              <iframe
                key={activePlaylist.id}
                src={activePlaylist.embedUrl}
                title={`${activePlaylist.label} — YouTube Playlist`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-[var(--color-border)] px-5 py-4 sm:flex-row sm:items-center sm:px-7 sm:py-5">
              <div className="min-w-0 space-y-0.5">
                <p className="font-editorial text-sm font-bold text-[var(--color-brand)] sm:text-base">
                  {activePlaylist.label}
                </p>
                <p className="text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
                  {activePlaylist.description}
                </p>
              </div>

              <a
                href={activePlaylist.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--color-brand)] underline decoration-[var(--color-brand-accent)] underline-offset-4 transition-colors hover:text-[var(--color-brand-red)] sm:text-sm"
              >
                <span>Buka Playlist di YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.85} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
