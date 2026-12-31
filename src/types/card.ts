import { ElementType, ComponentPropsWithoutRef } from 'react';

export interface CardProps<T extends ElementType = 'div'> {
  as?: T;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}

export type CardComponentProps<T extends ElementType> = CardProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof CardProps>;
