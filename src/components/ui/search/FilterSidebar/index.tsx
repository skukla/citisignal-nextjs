'use client';

import { useMemo, useCallback, memo } from 'react';
import { useExpandableSections } from '@/hooks/useExpandableSections';
import { hasActiveFilters, getActiveFilterEntries, initializeExpandedSections } from '@/lib/filter';
import type { FilterSidebarProps } from './FilterSidebar.types';
import FilterSidebarHeader from './FilterSidebarHeader';
import FilterSidebarSection from './FilterSidebarSection';
import FilterSidebarActiveFilters from './FilterSidebarActiveFilters';

function FilterSidebar({
  filters,
  activeFilters,
  onFilterChange,
  onClearFilters,
  isValidating,
}: FilterSidebarProps) {
  const initialExpandedSections = useMemo(
    () => initializeExpandedSections(filters, true),
    [filters]
  );

  const { expandedSections, toggleSection } = useExpandableSections({
    initialSections: initialExpandedSections,
  });

  const handleToggleSection = useCallback(
    (key: string) => {
      toggleSection(key);
    },
    [toggleSection]
  );

  const hasFiltersActive = useMemo(() => hasActiveFilters(activeFilters), [activeFilters]);

  const activeFilterEntries = useMemo(
    () => getActiveFilterEntries(activeFilters, filters),
    [activeFilters, filters]
  );

  return (
    <div
      data-inspector-component="FilterSidebar"
      className="w-full lg:w-64 bg-white border border-gray-200 rounded-lg p-6"
    >
      <FilterSidebarHeader hasActiveFilters={hasFiltersActive} onClearFilters={onClearFilters} />

      <div className="space-y-6">
        {filters.map((section) => (
          <FilterSidebarSection
            key={section.key}
            section={section}
            isExpanded={expandedSections[section.key] ?? true}
            activeFilters={activeFilters}
            onToggleSection={handleToggleSection}
            onFilterChange={onFilterChange}
            isValidating={isValidating}
          />
        ))}
      </div>

      <FilterSidebarActiveFilters
        activeFilterEntries={activeFilterEntries}
        onFilterChange={onFilterChange}
      />
    </div>
  );
}

export default memo(FilterSidebar);
