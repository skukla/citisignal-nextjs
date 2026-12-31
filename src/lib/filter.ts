import type {
  FilterOption,
  FilterSection,
  ActiveFilterEntry,
} from '@/components/ui/search/FilterSidebar/FilterSidebar.types';

export function hasActiveFilters(activeFilters: Record<string, string[]>): boolean {
  return Object.values(activeFilters).some((values) => values.length > 0);
}

export function findFilterOption(
  filters: FilterSection[],
  filterKey: string,
  optionId: string
): FilterOption | undefined {
  const filterSection = filters.find((f) => f.key === filterKey);
  return filterSection?.options.find((o) => o.id === optionId);
}

export function getActiveFilterEntries(
  activeFilters: Record<string, string[]>,
  filters: FilterSection[]
): ActiveFilterEntry[] {
  const entries: ActiveFilterEntry[] = [];

  Object.entries(activeFilters).forEach(([filterKey, values]) => {
    values.forEach((optionId) => {
      const option = findFilterOption(filters, filterKey, optionId);
      if (option) {
        entries.push({ filterKey, optionId, option });
      }
    });
  });

  return entries;
}

export function initializeExpandedSections(
  filters: FilterSection[],
  defaultExpanded: boolean = true
): Record<string, boolean> {
  return filters.reduce(
    (acc, filter) => ({
      ...acc,
      [filter.key]: defaultExpanded,
    }),
    {}
  );
}
