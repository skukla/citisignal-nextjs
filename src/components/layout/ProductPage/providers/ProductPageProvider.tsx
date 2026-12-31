'use client';

import { ReactNode, useMemo } from 'react';
import { ProductDataContext } from './ProductDataContext';
import { ProductFilterContext } from './ProductFilterContext';
import { ProductUIContext } from './ProductUIContext';
import { useProductCards } from '@/hooks/products/useProductCards';
import { useProductFacets } from '@/hooks/products/useProductFacets';
import { useProductList } from '../hooks/useProductList';
import { useProductPageParams } from '../hooks/useProductPageParams';
import { usePageLoading } from '../hooks/usePageLoading';
import type { PageData } from '../types';
import type { FilterSection } from '@/components/ui/search/FilterSidebar/FilterSidebar.types';
import type { BaseProduct } from '@/types/commerce';

const DEFAULT_PRODUCTS_PER_PAGE = 12;

interface Props {
  children: ReactNode;
  category?: string;
  pageData: PageData;
  limit?: number;
}

export function ProductPageProvider({
  children,
  category,
  pageData,
  limit = DEFAULT_PRODUCTS_PER_PAGE,
}: Props) {
  const urlState = useProductPageParams();

  const productData = useProductCards({
    phrase: urlState.search,
    filter: {
      categoryUrlKey: category,
      facets: urlState.facets,
      manufacturer: urlState.manufacturer,
      memory: urlState.memory,
      color: urlState.color,
      price: urlState.price,
    },
    sort: urlState.sort,
    limit,
    facets: urlState.hasActiveFilters || !!urlState.search,
  });

  const facetsData = useProductFacets({
    phrase: urlState.search,
    filter: {
      categoryUrlKey: category,
      facets: urlState.facets,
      manufacturer: urlState.manufacturer,
      memory: urlState.memory,
      color: urlState.color,
      price: urlState.price,
    },
  });

  const uiState = useProductList({
    products: (productData.items || []) as BaseProduct[],
  });

  const activeFiltersForLoading = useMemo(() => {
    const converted: Record<string, boolean | string[] | undefined> = {};
    Object.entries(urlState.activeFilters ?? {}).forEach(([key, value]) => {
      if (value === undefined || value === null) {
        converted[key] = undefined;
      } else if (Array.isArray(value)) {
        converted[key] = value;
      } else if (typeof value === 'boolean') {
        converted[key] = value;
      } else {
        converted[key] = [String(value)];
      }
    });
    return converted;
  }, [urlState.activeFilters]);

  const pageLoadingState = usePageLoading({
    productsLoading: productData.loading,
    facetsLoading: facetsData.loading,
    searchQuery: urlState.search,
    sortBy: urlState.formattedSort,
    activeFilters: activeFiltersForLoading,
  });

  return (
    <ProductDataContext.Provider
      value={{
        products: (productData.items || []) as BaseProduct[],
        loading: productData.loading ?? false,
        error: productData.error,
        totalCount: productData.totalCount ?? 0,
        hasMore: productData.hasMoreItems ?? false,
        facets: (facetsData.facets || []) as FilterSection[],
        loadMore: productData.loadMore,
        filteredProducts: (uiState.displayProducts || []) as BaseProduct[],
        isInitialLoading: pageLoadingState.isInitialLoad,
        isPageTransition: pageLoadingState.isPageTransition,
        isValidating: facetsData?.isValidating,
      }}
    >
      <ProductFilterContext.Provider
        value={{
          searchQuery: urlState.search ?? '',
          sortBy: urlState.formattedSort ?? 'RELEVANCE',
          activeFilters: (urlState.activeFilters ?? {}) as Record<
            string,
            string | number | string[] | undefined
          >,
          hasActiveFilters: urlState.hasActiveFilters ?? false,
          filterCount: urlState.filterCount ?? 0,
          category,
          setSearchQuery: urlState.updateSearch,
          setSortBy: urlState.updateSort,
          setFilter: urlState.updateFilter as (
            filterKey: string,
            value: string | number | string[] | undefined,
            checked?: boolean
          ) => void,
          clearFilters: urlState.clearFilters,
          pageData,
        }}
      >
        <ProductUIContext.Provider
          value={{
            viewMode: uiState.viewMode ?? 'grid',
            setViewMode: uiState.setViewMode,
            isTransitioning: uiState.isTransitioning ?? false,
            showMobileFilters: uiState.showMobileFilters ?? false,
            setShowMobileFilters: uiState.setShowMobileFilters,
          }}
        >
          {children}
        </ProductUIContext.Provider>
      </ProductFilterContext.Provider>
    </ProductDataContext.Provider>
  );
}
