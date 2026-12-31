'use client';

import { twMerge } from 'tailwind-merge';
import Container from './Container';
import type { SectionProps } from '@/types/layout';

export default function Section({
  children,
  className,
  background,
  gradient,
  fullWidth = false,
  noPadding = false,
  style,
}: SectionProps) {
  const sectionClasses = twMerge('w-full', background, className);

  const content = fullWidth ? children : <Container noPadding={noPadding}>{children}</Container>;

  return (
    <section
      className={sectionClasses}
      style={{ ...style, ...(gradient ? { background: gradient } : {}) }}
    >
      {content}
    </section>
  );
}
