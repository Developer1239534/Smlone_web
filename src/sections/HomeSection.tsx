'use client';

import * as React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { BranchConsultationButton } from '@/components/BranchConsultationButton';
import { TypewriterText } from '@/components/TypewriterText';
import { StoryScene } from '@/components/storytelling/StoryScene';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { COMPANY_PROFILE } from '@/data/company';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';
import { scrollToSection } from '@/lib/useActiveSection';

export function HomeSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const textParallaxRef = React.useRef<HTMLDivElement>(null);
  const topPhotoRef = React.useRef<HTMLDivElement>(null);
  const middlePhotoRef = React.useRef<HTMLDivElement>(null);
  const bottomPhotoRef = React.useRef<HTMLDivElement>(null);

  const [headlineDone, setHeadlineDone] = React.useState(false);

  const headlineLines = ['Becoming', 'Confident And', 'Competent'] as const;

  useStorytelling(
    ({ gsap, mm }) => {
      // Desktop & Laptop: multi-layer collage parallax depth as section scrolls
      mm.add(STORY_MEDIA_QUERIES.desktopAndLaptop, () => {
        if (!sectionRef.current) return;

        if (textParallaxRef.current) {
          gsap.fromTo(
            textParallaxRef.current,
            { y: 0, opacity: 1 },
            {
              y: -44,
              opacity: 0.35,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.9,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        const layers = [
          { el: topPhotoRef.current, y: -42, scale: 0.96 },
          { el: middlePhotoRef.current, y: -22, scale: 0.97 },
          { el: bottomPhotoRef.current, y: -56, scale: 0.95 },
        ];

        layers.forEach(({ el, y, scale }) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { y: 0, scale: 1, opacity: 1 },
            {
              y,
              scale,
              opacity: 0.55,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.9,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });

      // Tablet & Mobile: smooth scroll-up return scrub
      mm.add(STORY_MEDIA_QUERIES.tabletAndDown, () => {
        if (!sectionRef.current || !topPhotoRef.current) return;

        gsap.fromTo(
          topPhotoRef.current,
          { y: 0, opacity: 1 },
          {
            y: -18,
            opacity: 0.72,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.75,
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
    <StoryScene
      ref={sectionRef}
      id="home"
      sceneNumber="01"
      className="bg-[var(--color-brand)] pt-28 pb-16 text-white sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="smlone-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Column */}
          <div ref={textParallaxRef} className="min-w-0 lg:col-span-6">
            <div className="space-y-6 sm:space-y-7">
              <div className="hero-enter-item" style={{ animationDelay: '0ms' }}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-brand-accent)]">
                  MAKING YOU BETTER YOU
                </p>
              </div>

              <div className="hero-enter-item" style={{ animationDelay: '90ms' }}>
                <h1 className="hero-title font-bold">
                  <TypewriterText
                    text="Becoming Confident And Competent"
                    lines={headlineLines}
                    startDelayMs={140}
                    charDelayMs={36}
                    onComplete={() => setHeadlineDone(true)}
                  />
                </h1>
              </div>

              <div className="hero-enter-item" style={{ animationDelay: '180ms' }}>
                <p className="text-lg italic leading-snug text-white/95 sm:text-xl">
                  {headlineDone ? (
                    <TypewriterText
                      text={COMPANY_PROFILE.heroSubheadline}
                      startDelayMs={80}
                      charDelayMs={22}
                      repeatDelayMs={5500}
                      keepCursor
                    />
                  ) : (
                    <span className="invisible select-none">
                      {COMPANY_PROFILE.heroSubheadline}
                    </span>
                  )}
                </p>
              </div>

              <div
                className="hero-enter-item flex flex-col items-stretch gap-4 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
                style={{ animationDelay: '260ms' }}
              >
                <BranchConsultationButton
                  includeProfessional
                  className="smlone-hover-lift group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--color-brand-accent)] px-7 text-sm font-bold text-[var(--color-brand)] hover:bg-[var(--color-brand-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-brand)] sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Contact Us</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </BranchConsultationButton>
                <a
                  href="#programs"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('programs');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center self-start border-b border-white/45 px-1 text-sm font-semibold text-white transition-colors duration-200 hover:border-[var(--color-brand-accent)] hover:text-[var(--color-brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)]"
                >
                  <span>Explore Programs</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Layered 3-Photo Editorial Collage */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative mx-auto flex w-full max-w-[540px] flex-col py-4 sm:py-6 lg:ml-auto lg:mr-0">
              {/* Photo 1 (Top-Left Foreground): Orator Graduates */}
              <div
                ref={topPhotoRef}
                className="relative z-20 mr-auto w-[66%] hover:z-40 sm:w-[64%]"
              >
                <div className="hero-collage-item" style={{ animationDelay: '150ms' }}>
                  <div className="-rotate-[2deg] rounded-xl bg-white p-1 shadow-[0_22px_50px_-12px_rgba(10,16,28,0.6)] outline outline-1 outline-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:scale-[1.03] sm:rounded-2xl sm:p-1.5">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg sm:rounded-xl">
                      <Image
                        src="/images/hero/smlone-orator-graduates.webp"
                        alt="Peserta Orator SMLONE bersama sertifikat kelulusan"
                        fill
                        priority
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Photo 2 (Middle-Right Anchored): Corporate Training */}
              <div
                ref={middlePhotoRef}
                className="relative z-10 -mt-10 ml-auto w-[74%] hover:z-40 sm:-mt-14 sm:w-[72%]"
              >
                <div className="hero-collage-item" style={{ animationDelay: '750ms' }}>
                  <div className="rotate-[1.8deg] rounded-xl bg-white p-1 shadow-[0_20px_48px_-12px_rgba(10,16,28,0.58)] outline outline-1 outline-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:scale-[1.03] sm:rounded-2xl sm:p-1.5">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg sm:rounded-xl">
                      <Image
                        src="/images/hero/smlone-corporate-training.webp"
                        alt="Program Corporate Training & pengembangan tim di SMLONE"
                        fill
                        priority
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Photo 3 (Bottom-Left Foreground): Battle of Speeches */}
              <div
                ref={bottomPhotoRef}
                className="relative z-30 -mt-6 ml-[4%] mr-auto w-[70%] hover:z-40 sm:-mt-9 sm:w-[68%]"
              >
                <div className="hero-collage-item" style={{ animationDelay: '1350ms' }}>
                  <div className="-rotate-[1.5deg] rounded-xl bg-white p-1 shadow-[0_24px_55px_-12px_rgba(10,16,28,0.68)] outline outline-1 outline-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-0 hover:scale-[1.03] sm:rounded-2xl sm:p-1.5">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg sm:rounded-xl">
                      <Image
                        src="/images/hero/smlone-battle-of-speeches.webp"
                        alt="Ajang Battle of Speeches SMLONE di Podomoro City Deli Medan"
                        fill
                        priority
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StoryScene>
  );
}
