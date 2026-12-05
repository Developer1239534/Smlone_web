import * as React from 'react';
import type { SectionId } from '@/lib/constants';
import { cn } from '@/lib/utils';

export type SeamTransition =
  | 'none'
  | 'navy-to-light'
  | 'light-to-soft'
  | 'soft-to-light';

interface StorySceneProps {
  id: SectionId;
  sceneNumber: string;
  className?: string;
  seam?: SeamTransition;
  children: React.ReactNode;
}

export const StoryScene = React.forwardRef<HTMLElement, StorySceneProps>(
  function StoryScene(
    { id, sceneNumber, className, seam = 'none', children },
    ref,
  ) {
    return (
      <section
        ref={ref}
        id={id}
        data-story-scene={sceneNumber}
        className={cn('story-scene', className)}
      >
        {seam === 'navy-to-light' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[var(--color-brand)]/[0.07] to-transparent sm:h-16"
          />
        )}
        {seam === 'light-to-soft' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[var(--color-surface)] to-transparent sm:h-14"
          />
        )}
        {seam === 'soft-to-light' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[var(--color-surface-soft)] to-transparent sm:h-14"
          />
        )}
        {children}
      </section>
    );
  },
);
