import { createContext, useContext } from 'react';
import type { BaseProduct } from '@/types/commerce';
import type { FilterSection } from '@/components/ui/search/FilterSidebar/FilterSidebar.types';

interface ProductDataContextValue {
  products: BaseProduct[];
  loading: boolean;
  error?: Error;
  totalCount: number;
  hasMore: boolean;
  facets: FilterSection[];

  loadMore: () => void;

  filteredProducts: BaseProduct[];

  isInitialLoading: boolean;
  isPageTransition: boolean;
  isValidating?: boolean;
}

export const ProductDataContext = createContext<ProductDataContextValue | undefined>(undefined);

export function useProductData() {
  const context = useContext(ProductDataContext);
  if (!context) {
    throw new Error('useProductData must be used within ProductDataProvider');
  }
  return context;
}
