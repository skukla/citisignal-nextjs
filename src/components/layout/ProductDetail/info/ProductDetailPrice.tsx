import { useProductDetail } from '../providers/ProductDetailContext';
import { calculateDiscountPercentage } from '@/lib/pricing';
import type { ProductDetailPriceProps } from '../types';

export function ProductDetailPrice({ className, selectedVariant }: ProductDetailPriceProps) {
  const { product, loading } = useProductDetail();

  if (loading) {
    return (
      <div className={className}>
        <div className="space-y-2">
          <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const currentPrice = selectedVariant?.price || product.price;
  const originalPrice = selectedVariant?.originalPrice || product.originalPrice;
  const isOnSale = originalPrice && originalPrice !== currentPrice;

  const discountPercent =
    selectedVariant && selectedVariant.originalPrice && selectedVariant.price
      ? calculateDiscountPercentage(selectedVariant.originalPrice, selectedVariant.price)
      : product.discountPercent;

  return (
    <div data-inspector-component="ProductDetailPrice" className={className}>
      <div className="space-y-3">
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold text-gray-900 tracking-tight">{currentPrice}</span>

          {isOnSale && (
            <span className="text-xl text-gray-500 line-through font-medium">{originalPrice}</span>
          )}
        </div>

        {discountPercent && discountPercent > 0 && (
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-800">
              Save {discountPercent}%
            </span>
            {isOnSale && <span className="text-sm text-gray-600">You save</span>}
          </div>
        )}
      </div>
    </div>
  );
}
