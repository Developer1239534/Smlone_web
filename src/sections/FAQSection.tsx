'use client';

import * as React from 'react';
import { FAQAccordion } from '@/components/FAQAccordion';
import { StoryScene } from '@/components/storytelling/StoryScene';
import { FAQS } from '@/data/faqs';
import { STORY_MEDIA_QUERIES, useStorytelling } from '@/hooks/useStorytelling';
import { BranchConsultationButton } from '@/components/BranchConsultationButton';

export function FAQSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { opacity: 0.35, y: 16 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: contentRef.current,
                start: 'top 90%',
                end: 'top 58%',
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
    <StoryScene
      ref={sectionRef}
      id="faq"
      sceneNumber="05"
      seam="none"
      className="smlone-section border-t border-[var(--color-border)] bg-white"
    >
      <div
        ref={contentRef}
        data-story-anim
        className="smlone-container"
      >
        <div className="mx-auto max-w-3xl space-y-10 sm:space-y-12">
          {/* Centered Minimal Header */}
          <div className="space-y-3 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-red)]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="section-title font-editorial font-bold text-[var(--color-brand)]">
              How can we help you?
            </h2>
            <p className="body-text mx-auto max-w-xl text-[var(--color-muted)]">
              Find answers to common questions about SMLONE.
            </p>
          </div>

          {/* Single-Column Clean Minimal Accordion (6 Questions, + / - indicators) */}
          <FAQAccordion items={FAQS} />

          {/* Simple Bottom Contact CTA */}
          <div className="space-y-3 pt-4 text-center">
            <h3 className="font-editorial text-xl font-bold text-[var(--color-brand)]">
              Still have questions?
            </h3>
            <p className="text-sm text-[var(--color-muted)] sm:text-base">
              Contact our team for more information.
            </p>
            <div className="pt-2">
              <BranchConsultationButton
                includeProfessional
                className="smlone-hover-lift inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--color-brand)] px-7 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-brand-accent)] hover:text-[var(--color-brand)]"
              >
                Contact Us
              </BranchConsultationButton>
            </div>
          </div>
        </div>
      </div>
    </StoryScene>
  );
}
