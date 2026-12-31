'use client';

import { ProductDetailProvider as ContextProvider } from './ProductDetailContext';
import { useProductDetail as useProductDetailHook } from '@/hooks/products/useProductDetail';
import type { ProductDetailProviderProps } from '../types';

export function ProductDetailProvider({ children, productSlug }: ProductDetailProviderProps) {
  const { product, loading, error, isValidating } = useProductDetailHook({
    urlKey: productSlug,
  });

  const contextValue = {
    product,
    loading,
    error,
    isValidating,
  };

  return <ContextProvider value={contextValue}>{children}</ContextProvider>;
}
