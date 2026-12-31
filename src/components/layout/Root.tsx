'use client';

import { twMerge } from 'tailwind-merge';
import type { BaseComponentProps } from '@/types/ui';

export default function Root({ children, className }: BaseComponentProps) {
  return <div className={twMerge('min-h-screen w-full', className)}>{children}</div>;
}
