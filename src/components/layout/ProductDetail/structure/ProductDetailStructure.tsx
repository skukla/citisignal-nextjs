import type {
  ProductDetailBackgroundProps,
  ProductDetailContainerProps,
  ProductDetailLayoutProps,
} from '../types';

export function ProductDetailBackground({
  children,
  className,
  color = 'white',
}: ProductDetailBackgroundProps) {
  const baseClasses = 'min-h-screen';
  const colorClasses = color === 'white' ? 'bg-white' : 'bg-gray-50';
  const combinedClasses = `${baseClasses} ${colorClasses} ${className || ''}`.trim();

  return <div className={combinedClasses}>{children}</div>;
}

export function ProductDetailContainer({ children, className }: ProductDetailContainerProps) {
  const combinedClasses =
    `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 pb-16 sm:pb-20 lg:pb-24 ${className || ''}`.trim();

  return <div className={combinedClasses}>{children}</div>;
}

export function ProductDetailLayout({ children, className }: ProductDetailLayoutProps) {
  const combinedClasses = `grid gap-8 lg:grid-cols-2 lg:gap-12 py-8 ${className || ''}`.trim();

  return <div className={combinedClasses}>{children}</div>;
}

export const ProductDetailStructure = {
  Background: ProductDetailBackground,
  Container: ProductDetailContainer,
  Layout: ProductDetailLayout,
};
