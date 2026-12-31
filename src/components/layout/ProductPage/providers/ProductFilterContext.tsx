import { createContext, useContext } from 'react';
import type { PageData } from '../types';

interface ProductFilterContextValue {
  searchQuery: string;
  sortBy: string;
  activeFilters: Record<string, string | string[] | number | undefined>;
  hasActiveFilters: boolean;
  filterCount: number;
  category?: string;

  setSearchQuery: (query: string) => void;
  setSortBy: (sort: string) => void;
  setFilter: (
    filterKey: string,
    value: string | string[] | number | undefined,
    checked?: boolean
  ) => void;
  clearFilters: () => void;

  pageData: PageData;
}

export const ProductFilterContext = createContext<ProductFilterContextValue | undefined>(undefined);

export function useProductFilters() {
  const context = useContext(ProductFilterContext);
  if (!context) {
    throw new Error('useProductFilters must be used within ProductFilterProvider');
  }
  return context;
}
