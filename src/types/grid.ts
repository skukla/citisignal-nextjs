export type ResponsiveValue<T> = {
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
};

export type GridGap = 'sm' | 'md' | 'lg' | 'xl';

export interface GridProps {
  children: React.ReactNode;
  columns: ResponsiveValue<number>;
  gap?: GridGap;
  className?: string;
}
