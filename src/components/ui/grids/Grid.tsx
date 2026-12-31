'use client';

import { twMerge } from 'tailwind-merge';
import type { GridProps } from '@/types/grid';

export default function Grid({ children, columns, gap = 'md', className }: GridProps) {
  return (
    <div
      className={twMerge(
        'grid w-full auto-rows-fr',

        columns.sm && `grid-cols-${columns.sm}`,
        columns.md && `md:grid-cols-${columns.md}`,
        columns.lg && `lg:grid-cols-${columns.lg}`,
        columns.xl && `xl:grid-cols-${columns.xl}`,

        gap === 'sm' && 'gap-4',
        gap === 'md' && 'gap-6',
        gap === 'lg' && 'gap-8',
        gap === 'xl' && 'gap-12',

        className
      )}
    >
      {children}
    </div>
  );
}
