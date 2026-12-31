'use client';

import { twMerge } from 'tailwind-merge';
import type { BaseComponentProps } from '@/types/ui';

interface PageProps extends BaseComponentProps {
  background?: 'white' | 'gray';
}

export default function Page({ children, background = 'white', className }: PageProps) {
  return (
    <div
      className={twMerge(
        'min-h-screen w-full',
        background === 'gray' ? 'bg-gray-50' : 'bg-white',
        className
      )}
    >
      {children}
    </div>
  );
}
