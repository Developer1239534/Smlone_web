'use client';

import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let pluginRegistered = false;

export function ensureGsapRegistered() {
  if (typeof window === 'undefined' || pluginRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  pluginRegistered = true;
}

export const STORY_MEDIA_QUERIES = {
  desktop: '(min-width: 1200px) and (prefers-reduced-motion: no-preference)',
  laptop:
    '(min-width: 992px) and (max-width: 1199px) and (prefers-reduced-motion: no-preference)',
  tablet:
    '(min-width: 768px) and (max-width: 991px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
  tabletAndDown:
    '(max-width: 991px) and (prefers-reduced-motion: no-preference)',
  desktopAndLaptop:
    '(min-width: 992px) and (prefers-reduced-motion: no-preference)',
  anyMotion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const;

let refreshTimer: number | null = null;

/**
 * Safely schedules ScrollTrigger coordinate recalculation after dynamic height
 * changes (e.g., FAQ accordions, program detail drawers, branch selection).
 */
export function scheduleScrollTriggerRefresh(delayMs = 340) {
  if (typeof window === 'undefined') return;
  ensureGsapRegistered();
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    ScrollTrigger.refresh();
  }, delayMs);
}

export interface StorytellingContextHelpers {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  mm: gsap.MatchMedia;
}

/**
 * Registers responsive GSAP + ScrollTrigger storytelling timelines inside a
 * scoped gsap.context with automatic cleanup on unmount.
 */
export function useStorytelling(
  setup: (helpers: StorytellingContextHelpers) => void,
  scope: React.RefObject<HTMLElement | null>,
  deps: React.DependencyList = [],
) {
  React.useEffect(() => {
    if (typeof window === 'undefined' || !scope.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      setup({ gsap, ScrollTrigger, mm });
    }, scope);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

