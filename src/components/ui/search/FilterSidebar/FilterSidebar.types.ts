export interface FilterOption {
  id: string;
  name: string;
  count?: number;
}

export interface FilterSection {
  title: string;
  key: string;
  attributeCode?: string;
  options: FilterOption[];
  type: 'checkbox' | 'radio';
}

export interface ActiveFilterEntry {
  filterKey: string;
  optionId: string;
  option: FilterOption;
}

export interface FilterSidebarProps {
  filters: FilterSection[];
  activeFilters: Record<string, string[]>;
  onFilterChange: (filterKey: string, value: string, checked: boolean) => void;
  onClearFilters: () => void;
  isValidating?: boolean;
}

export interface FilterSidebarHeaderProps {
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export interface FilterSidebarSectionProps {
  section: FilterSection;
  isExpanded: boolean;
  activeFilters: Record<string, string[]>;
  onToggleSection: (key: string) => void;
  onFilterChange: (filterKey: string, value: string, checked: boolean) => void;
  isValidating?: boolean;
}

export interface FilterSidebarOptionProps {
  option: FilterOption;
  sectionKey: string;
  sectionType: 'checkbox' | 'radio';
  isSelected: boolean;
  onFilterChange: (filterKey: string, value: string, checked: boolean) => void;
}

export interface FilterSidebarActiveFiltersProps {
  activeFilterEntries: ActiveFilterEntry[];
  onFilterChange: (filterKey: string, value: string, checked: boolean) => void;
}
