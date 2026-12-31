'use client';

import SearchSortBar from '@/components/ui/search/SearchSortBar';
import { SORT_OPTIONS, type SortOption } from '@/lib/constants';

export interface SearchAndSortProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sortBy: SortOption) => void;
  searchPlaceholder?: string;
}

export default function SearchAndSort({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  searchPlaceholder = 'Search...',
}: SearchAndSortProps) {
  return (
    <SearchSortBar
      searchQuery={searchQuery}
      onSearchChange={onSearchChange}
      sortBy={sortBy}
      onSortChange={onSortChange}
      sortOptions={SORT_OPTIONS}
      searchPlaceholder={searchPlaceholder}
    />
  );
}
