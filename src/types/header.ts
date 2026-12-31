import { ElementType, ReactNode } from 'react';

export type HeaderSize = 'sm' | 'md' | 'lg';

export interface PageHeaderProps {
  title: string;
  description?: string;
  icon: ElementType;
  actions?: ReactNode;
  className?: string;
  'aria-label'?: string;
}

export interface SectionHeaderProps {
  title: string;
  description?: string;
  size?: HeaderSize;
  centered?: boolean;
  className?: string;
  'aria-level'?: number;
}
