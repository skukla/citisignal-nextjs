'use client';

import { ReactNode } from 'react';
import { FadeTransition } from './FadeTransition';

interface LayeredTransitionProps {
  skeleton: ReactNode;
  content: ReactNode;
  showContent: boolean;
  duration?: number;
  className?: string;
  skeletonClassName?: string;
  contentClassName?: string;
}

export function LayeredTransition({
  skeleton,
  content,
  showContent,
  duration = 300,
  className = '',
  skeletonClassName = '',
  contentClassName = '',
}: LayeredTransitionProps) {
  if (showContent) {
    return (
      <div className={className}>
        <FadeTransition show={true} duration={duration} className={contentClassName}>
          {content}
        </FadeTransition>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className={skeletonClassName}>{skeleton}</div>
    </div>
  );
}
