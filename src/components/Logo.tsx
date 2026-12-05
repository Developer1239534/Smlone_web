import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'full-color' | 'white';
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  variant = 'full-color',
  className,
  priority = false,
}: BrandLogoProps) {
  const src =
    variant === 'white'
      ? '/logos/logo-smlone-white.png'
      : '/logos/logo-smlone-full-color.png';

  return (
    <span
      data-protected-asset
      className="relative inline-flex shrink-0 select-none"
    >
      <Image
        src={src}
        alt="SMLONE — Making You, Better You"
        width={200}
        height={196}
        priority={priority}
        unoptimized
        draggable={false}
        className={cn(
          'pointer-events-none h-16 w-auto select-none object-contain sm:h-[74px]',
          className,
        )}
      />
    </span>
  );
}
