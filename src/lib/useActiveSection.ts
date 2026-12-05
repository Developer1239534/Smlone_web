'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import type { SectionId } from './constants';

export function useActiveSection(
  sectionIds: readonly SectionId[],
): SectionId {
  const pathname = usePathname();
  const [activeId, setActiveId] = React.useState<SectionId>(
    sectionIds[0] ?? 'home',
  );

  React.useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0, 0.15, 0.4],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBounds = () => {
      if (window.scrollY < 80) {
        setActiveId('home');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? 'faq');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, [sectionIds, pathname]);

  return activeId;
}

export function scrollToSection(id: SectionId) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  window.history.replaceState(null, '', id === 'home' ? '#home' : `#${id}`);
}
