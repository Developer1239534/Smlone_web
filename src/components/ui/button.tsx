import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233245] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer text-center',
  {
    variants: {
      variant: {
        primary: 'bg-[#ffc700] text-[#233245] hover:bg-[#e5b300] shadow-sm',
        navy: 'bg-[#233245] text-white hover:bg-[#192433] shadow-sm',
        red: 'bg-[#b12f17] text-white hover:bg-[#962612] shadow-sm',
        outline:
          'border-2 border-[#233245] bg-transparent text-[#233245] hover:bg-[#233245] hover:text-white',
        outlineLight:
          'border-2 border-white/80 bg-transparent text-white hover:bg-white hover:text-[#233245]',
        ghost: 'bg-transparent text-[#233245] hover:bg-[#f0f0f0]',
      },
      size: {
        sm: 'min-h-[44px] px-4 text-xs sm:min-h-[40px]',
        md: 'min-h-[44px] px-5 text-sm',
        lg: 'min-h-[48px] px-7 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
