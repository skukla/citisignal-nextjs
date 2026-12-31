'use client';

import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface TwoColumnLayoutProps {
  children: ReactNode[];
  className?: string;
}

export default function TwoColumnLayout({ children, className }: TwoColumnLayoutProps) {
  const [sidebar, content] = children;

  return (
    <div className={twMerge('flex flex-col lg:flex-row gap-8', className)}>
      {sidebar}
      <div className="flex-1">{content}</div>
    </div>
  );
}
