import { useMemo } from 'react';

interface ProductImageProps {
  product: {
    name: string;
    image?: { url: string; altText?: string; label?: string };
    images?: Array<{ url: string; altText: string; type?: string; position?: number }>;
  } | null;
  selectedVariant?: {
    image?: { url: string; altText?: string };
    sku?: string;
  } | null;
}

export function useProductImage({ product, selectedVariant }: ProductImageProps) {
  return useMemo(() => {
    if (!product) {
      return null;
    }

    if (selectedVariant?.image?.url) {
      return {
        url: selectedVariant.image.url,
        altText:
          selectedVariant.image.altText ||
          `${product.name} - ${selectedVariant.sku || 'variant'}` ||
          product.name,
      };
    }

    const primaryImage = product.images?.[0] || product.image;
    if (!primaryImage) {
      return null;
    }

    return {
      url: primaryImage.url,
      altText:
        ('altText' in primaryImage ? primaryImage.altText : primaryImage.label) || product.name,
    };
  }, [product, selectedVariant]);
}
