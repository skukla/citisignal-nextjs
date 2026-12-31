'use client';

import { twMerge } from 'tailwind-merge';
import type { SpinnerProps } from '@/types/ui';

export default function Spinner({
  size = 'md',
  className,
  'aria-label': ariaLabel = 'Loading',
}: SpinnerProps) {
  return (
    <div
      className={twMerge(
        'border-2 border-purple-400 border-t-transparent rounded-full animate-spin',
        size === 'sm' && 'w-5 h-5',
        size === 'md' && 'w-6 h-6',
        size === 'lg' && 'w-8 h-8',
        className
      )}
      aria-label={ariaLabel}
      aria-hidden="true"
      role="progressbar"
    />
  );
}
