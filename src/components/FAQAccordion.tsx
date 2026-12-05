'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { scheduleScrollTriggerRefresh } from '@/hooks/useStorytelling';
import { cn } from '@/lib/utils';
import { EASE_SMOOTH } from './ScrollReveal';

export interface FAQAccordionEntry {
  id: string;
  question: string;
  answer: string;
  badge?: string;
}

interface FAQAccordionProps {
  items: FAQAccordionEntry[];
  className?: string;
}

export function FAQAccordion({ items, className }: FAQAccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(
    items[0]?.id ?? null,
  );
  const reduced = useReducedMotion();

  return (
    <div
      className={cn(
        'divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]',
        className,
      )}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="transition-colors">
            <button
              type="button"
              id={`faq-trigger-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => {
                setOpenId(isOpen ? null : item.id);
                scheduleScrollTriggerRefresh(320);
              }}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[var(--color-brand-red)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] cursor-pointer sm:py-6"
            >
              <span className="flex flex-col gap-1.5">
                {item.badge && (
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-brand-red)]">
                    {item.badge}
                  </span>
                )}
                <span
                  className={cn(
                    'text-base font-medium leading-snug sm:text-lg',
                    isOpen
                      ? 'text-[var(--color-brand-red)]'
                      : 'text-[var(--color-ink)]',
                  )}
                >
                  {item.question}
                </span>
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                className="flex h-8 w-8 shrink-0 items-center justify-center text-[var(--color-ink)]"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                )}
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                  className="overflow-hidden"
                >
                  <div className="max-w-[62ch] pb-6 pr-8 text-base leading-[1.7] text-[var(--color-muted)]">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
