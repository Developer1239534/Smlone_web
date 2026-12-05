'use client';

import * as React from 'react';
import {
  STORY_MEDIA_QUERIES,
  ensureGsapRegistered,
  scheduleScrollTriggerRefresh,
  useStorytelling,
} from '@/hooks/useStorytelling';

interface StorytellingContainerProps {
  children: React.ReactNode;
}

export function StorytellingContainer({
  children,
}: StorytellingContainerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);

  useStorytelling(
    ({ gsap, mm }) => {
      mm.add(STORY_MEDIA_QUERIES.anyMotion, () => {
        if (!progressBarRef.current || !containerRef.current) return;

        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    containerRef,
    [],
  );

  React.useEffect(() => {
    ensureGsapRegistered();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        scheduleScrollTriggerRefresh(120);
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="story-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="story-progress-bar" />
      </div>
      {children}
    </div>
  );
}

