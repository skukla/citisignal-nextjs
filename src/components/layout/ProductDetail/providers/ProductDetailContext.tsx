'use client';

import { createContext, useContext } from 'react';
import type { ProductDetailContextValue } from '../types';

const ProductDetailContext = createContext<ProductDetailContextValue | undefined>(undefined);

export const ProductDetailProvider = ProductDetailContext.Provider;

export function useProductDetail(): ProductDetailContextValue {
  const context = useContext(ProductDetailContext);

  if (context === undefined) {
    throw new Error('useProductDetail must be used within a ProductDetailProvider');
  }

  return context;
}
