import { useRef, useEffect, useState } from 'react';

interface PageLoadingState {
  productsLoading: boolean;
  facetsLoading: boolean;
  searchQuery?: string;
  sortBy?: string;
  activeFilters?: Record<string, string[] | boolean | undefined>;
}

export function usePageLoading({
  productsLoading,
  facetsLoading,
  searchQuery,
  sortBy,
  activeFilters,
}: PageLoadingState) {
  const initialLoadComplete = useRef(false);
  const lastSearchQuery = useRef(searchQuery);
  const lastSortBy = useRef(sortBy);
  const lastActiveFilters = useRef(activeFilters);
  const [isInSearchTransition, setIsInSearchTransition] = useState(false);
  const [isInSortTransition, setIsInSortTransition] = useState(false);
  const [isInFilterTransition, setIsInFilterTransition] = useState(false);

  useEffect(() => {
    if (!productsLoading && !facetsLoading) {
      if (!initialLoadComplete.current) {
        initialLoadComplete.current = true;
      }
      if (isInSearchTransition) {
        setIsInSearchTransition(false);
      }
      if (isInSortTransition) {
        setIsInSortTransition(false);
      }
      if (isInFilterTransition) {
        setIsInFilterTransition(false);
      }
    }
  }, [
    productsLoading,
    facetsLoading,
    isInSearchTransition,
    isInSortTransition,
    isInFilterTransition,
  ]);

  useEffect(() => {
    if (searchQuery !== lastSearchQuery.current) {
      lastSearchQuery.current = searchQuery;
      if (initialLoadComplete.current) {
        setIsInSearchTransition(true);
      }
    }
  }, [searchQuery]);

  useEffect(() => {
    if (sortBy !== lastSortBy.current) {
      lastSortBy.current = sortBy;
      if (initialLoadComplete.current) {
        setIsInSortTransition(true);
      }
    }
  }, [sortBy]);

  useEffect(() => {
    const activeFiltersString = JSON.stringify(activeFilters || {});
    const lastActiveFiltersString = JSON.stringify(lastActiveFilters.current || {});

    if (activeFiltersString !== lastActiveFiltersString) {
      lastActiveFilters.current = activeFilters;
      if (initialLoadComplete.current) {
        setIsInFilterTransition(true);
      }
    }
  }, [activeFilters]);

  const isInitialLoad = !initialLoadComplete.current && (productsLoading || facetsLoading);
  const isSearching = isInSearchTransition && (productsLoading || facetsLoading);
  const isSorting = isInSortTransition && (productsLoading || facetsLoading);
  const isFiltering = isInFilterTransition && (productsLoading || facetsLoading);

  return {
    isInitialLoad,
    isPageTransition: isInitialLoad || isSearching || isSorting || isFiltering,
  };
}
