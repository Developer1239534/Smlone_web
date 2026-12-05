import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  overline?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  overline,
  title,
  description,
  align = 'left',
  theme = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'min-w-0 max-w-2xl space-y-4',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {overline && (
        <p
          className={cn(
            'text-xs font-bold uppercase tracking-[0.2em]',
            theme === 'dark'
              ? 'text-[var(--color-brand-accent)]'
              : 'text-[var(--color-brand-red)]',
          )}
        >
          {overline}
        </p>
      )}
      <h2
        className={cn(
          'section-title font-editorial font-bold',
          theme === 'dark' ? 'text-white' : 'text-[var(--color-ink)]',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'body-text max-w-[60ch]',
            theme === 'dark' ? 'text-white/80' : 'text-[var(--color-muted)]',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
