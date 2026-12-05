'use client';

import * as React from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TypewriterTextProps {
  text: string;
  /** Optional explicit line breaks while keeping full layout reservation */
  lines?: readonly string[];
  className?: string;
  cursorClassName?: string;
  /** Milliseconds before typing begins */
  startDelayMs?: number;
  /** Milliseconds per character typed */
  charDelayMs?: number;
  /** Loop cleanly after holding complete text (ms). Omit to type once. */
  repeatDelayMs?: number;
  /** Keep blinking cursor visible after typing completes */
  keepCursor?: boolean;
  /** Optional callback once the first full pass finishes */
  onComplete?: () => void;
}

export function TypewriterText({
  text,
  lines,
  className,
  cursorClassName,
  startDelayMs = 0,
  charDelayMs = 34,
  repeatDelayMs,
  keepCursor = false,
  onComplete,
}: TypewriterTextProps) {
  const reduced = useReducedMotion() ?? false;
  const hostRef = React.useRef<HTMLSpanElement>(null);
  const countRef = React.useRef(0);
  const finishedOnceRef = React.useRef(false);
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [inView, setInView] = React.useState(true);
  const [visibleCount, setVisibleCount] = React.useState(0);

  const fullText = lines ? lines.join('\n') : text;

  React.useEffect(() => {
    countRef.current = 0;
    finishedOnceRef.current = false;
    setVisibleCount(0);
  }, [fullText]);

  React.useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    if (reduced) {
      countRef.current = fullText.length;
      setVisibleCount(fullText.length);
      if (!finishedOnceRef.current) {
        finishedOnceRef.current = true;
        onCompleteRef.current?.();
      }
      return;
    }

    if (!inView) return;

    let timer: number | undefined;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const next = countRef.current + 1;
      countRef.current = next;
      setVisibleCount(next);

      if (next < fullText.length) {
        const currentChar = fullText[next - 1];
        const pauseBoost = currentChar === '\n' ? charDelayMs * 2 : 0;
        timer = window.setTimeout(tick, charDelayMs + pauseBoost);
      } else {
        if (!finishedOnceRef.current) {
          finishedOnceRef.current = true;
          onCompleteRef.current?.();
        }
        if (repeatDelayMs && repeatDelayMs > 0) {
          timer = window.setTimeout(() => {
            if (cancelled) return;
            countRef.current = 0;
            setVisibleCount(0);
            timer = window.setTimeout(tick, 280);
          }, repeatDelayMs);
        }
      }
    };

    if (countRef.current < fullText.length) {
      const initialWait = countRef.current === 0 ? startDelayMs : charDelayMs;
      timer = window.setTimeout(tick, initialWait);
    } else if (repeatDelayMs && repeatDelayMs > 0) {
      timer = window.setTimeout(() => {
        if (cancelled) return;
        countRef.current = 0;
        setVisibleCount(0);
        timer = window.setTimeout(tick, 280);
      }, repeatDelayMs);
    }

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [reduced, inView, fullText, startDelayMs, charDelayMs, repeatDelayMs]);

  if (reduced) {
    return (
      <span className={cn('inline-block whitespace-pre-line', className)}>
        {fullText}
      </span>
    );
  }

  const displayed = fullText.slice(0, visibleCount);
  const isTyping = visibleCount < fullText.length;
  const showCaret = isTyping || keepCursor;

  return (
    <span
      ref={hostRef}
      aria-label={text}
      className={cn('relative inline-block w-full', className)}
    >
      {/* Invisible full text reserves exact multi-line dimensions -> zero layout shift */}
      <span
        aria-hidden="true"
        className="invisible block whitespace-pre-line select-none"
      >
        {fullText}
      </span>

      {/* Visible typed text with crisp SMLONE caret */}
      <span
        aria-hidden="true"
        className="absolute inset-0 block whitespace-pre-line"
      >
        {displayed}
        {showCaret && (
          <span
            className={cn(
              'ml-0.5 inline-block h-[0.88em] w-[2.5px] translate-y-[0.08em] rounded-full bg-[var(--color-brand-accent)]',
              isTyping ? 'opacity-100' : 'animate-pulse',
              cursorClassName,
            )}
          />
        )}
      </span>
    </span>
  );
}
