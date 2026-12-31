'use client';

import { twMerge } from 'tailwind-merge';
import Section from './Section';
import type { SectionProps } from '@/types/layout';

export default function ContentSection({ className, children, ...props }: SectionProps) {
  return (
    <Section className={twMerge('py-20', className)} {...props}>
      {children}
    </Section>
  );
}
