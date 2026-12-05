'use client';

import * as React from 'react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { cn } from '@/lib/utils';

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 20,
  immediate = false,
  className,
}: ScrollRevealProps) {
  const reduced = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const distance = isMobile ? Math.min(y, 12) : y;
  const duration = isMobile ? 0.45 : 0.65;
  const resolvedDelay = isMobile ? 0 : delay;

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: distance }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay: resolvedDelay, ease: EASE_SMOOTH }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay: resolvedDelay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function ImageReveal({
  children,
  delay = 0,
  immediate = false,
  className,
}: ImageRevealProps) {
  const reduced = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (reduced) {
    return <div className={cn('overflow-hidden', className)}>{children}</div>;
  }

  const initialProps = isMobile
    ? { opacity: 0, y: 12 }
    : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)', scale: 1.03 };

  const animateProps = isMobile
    ? { opacity: 1, y: 0 }
    : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 };

  const duration = isMobile ? 0.45 : 0.72;
  const resolvedDelay = isMobile ? 0 : delay;

  if (immediate) {
    return (
      <motion.div
        initial={initialProps}
        animate={animateProps}
        transition={{ duration, delay: resolvedDelay, ease: EASE_SMOOTH }}
        className={cn('overflow-hidden', className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialProps}
      whileInView={animateProps}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay: resolvedDelay, ease: EASE_SMOOTH }}
      className={cn('overflow-hidden', className)}
    >
      {children}
    </motion.div>
  );
}
