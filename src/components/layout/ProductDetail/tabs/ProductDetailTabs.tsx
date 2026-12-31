import type { ProductDetailTabsProps } from '../types';

export function ProductDetailTabs({ children, className }: ProductDetailTabsProps) {
  const combinedClasses = `mt-16 border-t-2 border-gray-300 pt-12 ${className || ''}`.trim();

  return (
    <div className={combinedClasses}>
      <div className="space-y-12">{children}</div>
    </div>
  );
}
