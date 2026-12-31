'use client';

import { ElementType } from 'react';
import { twMerge } from 'tailwind-merge';
import type { CardComponentProps } from '@/types/card';

export default function Card<T extends ElementType = 'div'>({
  as,
  children,
  interactive = false,
  className,
  ...props
}: CardComponentProps<T>) {
  const Component = as || 'div';

  const classes = twMerge(
    'bg-white border border-gray-200 rounded-xl relative',

    'flex flex-col h-full',

    interactive ? 'shadow-sm hover:shadow-lg transition-shadow duration-300' : 'shadow-sm',

    className
  );

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
