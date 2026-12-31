'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import FilterSidebarResponsive from '@/components/ui/search/FilterSidebar/FilterSidebarResponsive';
import FilterSidebarSkeleton from '@/components/ui/search/FilterSidebar/FilterSidebarSkeleton';
import { LayeredTransition } from '@/components/ui/transitions/LayeredTransition';
import { useProductFilters } from '../providers/ProductFilterContext';
import { useProductUI } from '../providers/ProductUIContext';
import { useProductData } from '../providers/ProductDataContext';

export function ProductPageFilters() {
  const { activeFilters, setFilter, clearFilters } = useProductFilters();

  const { showMobileFilters, setShowMobileFilters } = useProductUI();

  const { facets, isInitialLoading, loading, isValidating } = useProductData();

  const [expandedSections] = useState<Record<string, boolean>>({});

  const previousFacetsRef = useRef(facets);
  useEffect(() => {
    if (facets && facets.length > 0) {
      previousFacetsRef.current = facets;
    }
  }, [facets]);

  const skeletonSections = useMemo(() => {
    const facetsToUse = facets && facets.length > 0 ? facets : previousFacetsRef.current;
    if (facetsToUse && facetsToUse.length > 0) {
      return facetsToUse.map((f) => ({
        key: f.key,
        optionCount: f.options.length,
      }));
    }
    return undefined;
  }, [facets]);

  const normalizedActiveFilters = useMemo(() => {
    const normalized: Record<string, string[]> = {};
    Object.entries(activeFilters).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      if (Array.isArray(value)) {
        normalized[key] = value.map(String);
      } else {
        normalized[key] = [String(value)];
      }
    });
    return normalized;
  }, [activeFilters]);

  const hasFacets = facets && facets.length > 0;
  const hasPreviousFacets = previousFacetsRef.current && previousFacetsRef.current.length > 0;

  if (!isInitialLoading && !loading && !hasFacets && !hasPreviousFacets) {
    return null;
  }

  const showContent = hasFacets || hasPreviousFacets;

  const facetsToDisplay = hasFacets ? facets : hasPreviousFacets ? previousFacetsRef.current : [];

  return (
    <LayeredTransition
      skeleton={
        <FilterSidebarSkeleton sections={skeletonSections} expandedSections={expandedSections} />
      }
      content={
        <FilterSidebarResponsive
          filters={facetsToDisplay || []}
          activeFilters={normalizedActiveFilters}
          onFilterChange={setFilter}
          onClearFilters={clearFilters}
          showMobileFilters={showMobileFilters}
          setShowMobileFilters={setShowMobileFilters}
          isValidating={isValidating || (loading && hasPreviousFacets && !hasFacets)}
        />
      }
      showContent={showContent}
      duration={300}
    />
  );
}
