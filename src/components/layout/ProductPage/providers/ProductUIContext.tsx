import { createContext, useContext } from 'react';
import type { ViewMode } from '../hooks/useProductList';

interface ProductUIContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isTransitioning: boolean;

  showMobileFilters: boolean;
  setShowMobileFilters: (show: boolean) => void;
}

export const ProductUIContext = createContext<ProductUIContextValue | undefined>(undefined);

export function useProductUI() {
  const context = useContext(ProductUIContext);
  if (!context) {
    throw new Error('useProductUI must be used within ProductUIProvider');
  }
  return context;
}
