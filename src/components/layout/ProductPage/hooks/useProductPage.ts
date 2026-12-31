import { useProductData } from '../providers/ProductDataContext';
import { useProductFilters } from '../providers/ProductFilterContext';
import { useProductUI } from '../providers/ProductUIContext';

export function useProductPage() {
  const data = useProductData();
  const filters = useProductFilters();
  const ui = useProductUI();

  return {
    products: data.products,
    loading: data.loading,
    error: data.error,
    totalCount: data.totalCount,
    hasMore: data.hasMore,
    facets: data.facets,
    loadMore: data.loadMore,
    filteredProducts: data.filteredProducts,

    searchQuery: filters.searchQuery,
    sortBy: filters.sortBy,
    activeFilters: filters.activeFilters,
    hasActiveFilters: filters.hasActiveFilters,
    filterCount: filters.filterCount,
    setSearchQuery: filters.setSearchQuery,
    setSortBy: filters.setSortBy,
    setFilter: filters.setFilter,
    clearFilters: filters.clearFilters,
    pageData: filters.pageData,

    viewMode: ui.viewMode,
    setViewMode: ui.setViewMode,
    isTransitioning: ui.isTransitioning,
    showMobileFilters: ui.showMobileFilters,
    setShowMobileFilters: ui.setShowMobileFilters,
  };
}
