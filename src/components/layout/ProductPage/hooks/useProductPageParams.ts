import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import type { SortInput } from '@/hooks/products/useProductCards';

export const SORT_OPTIONS = [
  { value: 'RELEVANCE', label: 'Best Match', direction: 'DESC' as const },
  { value: 'PRICE_ASC', label: 'Price: Low to High', direction: 'ASC' as const },
  { value: 'PRICE_DESC', label: 'Price: High to Low', direction: 'DESC' as const },
  { value: 'NAME_ASC', label: 'Name: A to Z', direction: 'ASC' as const },
  { value: 'NAME_DESC', label: 'Name: Z to A', direction: 'DESC' as const },
] as const;

function parseSortString(sortString: string): SortInput | undefined {
  if (!sortString || sortString === 'RELEVANCE') {
    return { attribute: 'RELEVANCE', direction: 'DESC' };
  }

  const parts = sortString.split('_');
  if (parts.length === 2) {
    const [attribute, direction] = parts;
    return {
      attribute: attribute as SortInput['attribute'],
      direction: direction as SortInput['direction'],
    };
  }

  return undefined;
}

interface ProductPageParams {
  search?: string;
  category?: string;
  facets?: Record<string, string | string[]>;

  manufacturer?: string;
  memory?: string[];
  color?: string[];
  price?: string[];

  sort?: SortInput;

  page?: number;
}

interface UseProductPageParamsResult extends ProductPageParams {
  updateSearch: (search: string) => void;
  updateSort: (sortKey: string) => void;
  updateFilter: (
    filterKey: string,
    value: string | string[] | number | boolean,
    checked?: boolean
  ) => void;
  updatePage: (page: number) => void;
  clearFilters: () => void;

  hasActiveFilters: boolean;
  filterCount: number;
  activeFilters: Record<string, string | string[] | number | boolean>;
  formattedSort: string;
}

export function useProductPageParams(): UseProductPageParamsResult {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const params = useMemo((): ProductPageParams => {
    const search = searchParams.get('search') || undefined;
    const category = searchParams.get('category') || undefined;
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : undefined;

    const facets: Record<string, string | string[]> = {};

    const reservedKeys = ['search', 'category', 'page', 'sort'];
    searchParams.forEach((value, key) => {
      if (!reservedKeys.includes(key)) {
        const values = value.split(',').filter(Boolean);
        facets[key] = values.length === 1 ? values[0] : values;
      }
    });

    const manufacturer = searchParams.get('manufacturer') || undefined;
    const memory = searchParams.get('memory')?.split(',').filter(Boolean) || undefined;
    const color = searchParams.get('color')?.split(',').filter(Boolean) || undefined;
    const price = searchParams.get('price')?.split(',').filter(Boolean) || undefined;

    const sortParam = searchParams.get('sort');
    const sort = sortParam ? parseSortString(sortParam) : undefined;

    return {
      search,
      category,
      facets: Object.keys(facets).length > 0 ? facets : undefined,
      manufacturer,
      memory,
      color,
      price,
      sort,
      page,
    };
  }, [searchParams]);

  const updateParams = useCallback(
    (updates: Record<string, string | string[] | number | boolean | null | undefined>) => {
      const newParams = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') {
          newParams.delete(key);
        } else if (Array.isArray(value)) {
          if (value.length > 0) {
            newParams.set(key, value.join(','));
          } else {
            newParams.delete(key);
          }
        } else {
          newParams.set(key, String(value));
        }
      });

      if (!('page' in updates) && newParams.get('page')) {
        newParams.delete('page');
      }

      router.push(`${pathname}?${newParams.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const updateSearch = useCallback(
    (search: string) => {
      updateParams({ search: search || undefined });
    },
    [updateParams]
  );

  const updateSort = useCallback(
    (sortKey: string) => {
      updateParams({ sort: sortKey || undefined });
    },
    [updateParams]
  );

  const updatePage = useCallback(
    (page: number) => {
      updateParams({ page: page > 1 ? page : undefined });
    },
    [updateParams]
  );

  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  const filterCount = useMemo(() => {
    let count = 0;
    if (params.search) count++;

    if (params.facets) {
      count += Object.keys(params.facets).length;
    } else {
      if (params.manufacturer) count++;
      if (params.memory?.length) count++;
      if (params.color?.length) count++;
      if (params.price?.length) count++;
    }

    return count;
  }, [params]);

  const activeFilters = useMemo(() => {
    if (params.facets) {
      const filters: Record<string, string | string[] | number | boolean> = {};
      Object.entries(params.facets).forEach(([key, value]) => {
        filters[key] = Array.isArray(value) ? value : [value];
      });
      return filters;
    }

    const filters: Record<string, string | string[] | number | boolean> = {};
    if (params.manufacturer) filters.cs_manufacturer = [params.manufacturer];
    if (params.memory?.length) filters.cs_memory = params.memory;
    if (params.color?.length) filters.cs_color = params.color;
    if (params.price?.length) filters.price = params.price;
    return filters;
  }, [params]);

  const formattedSort = useMemo(() => {
    if (!params.sort) return 'RELEVANCE';
    if (params.sort.attribute === 'RELEVANCE') return 'RELEVANCE';
    return `${params.sort.attribute}_${params.sort.direction}`;
  }, [params.sort]);

  const updateFilter = useCallback(
    (filterKey: string, value: string | string[] | number | boolean, checked?: boolean) => {
      const currentFacets = params.facets || {};
      const currentValues = currentFacets[filterKey];

      const currentArray = currentValues
        ? Array.isArray(currentValues)
          ? currentValues
          : [currentValues]
        : [];

      const stringValue = String(value);

      let newValues: string | string[] | undefined;
      if (checked) {
        newValues = [...currentArray, stringValue];
      } else {
        const filteredValues = currentArray.filter((v) => v !== stringValue);
        newValues = filteredValues.length > 0 ? filteredValues : undefined;
      }

      const updatedFacets = { ...currentFacets };
      if (newValues) {
        updatedFacets[filterKey] = newValues;
      } else {
        delete updatedFacets[filterKey];
      }

      const newParams = new URLSearchParams(searchParams.toString());

      const reservedKeys = ['search', 'category', 'page', 'sort'];
      Array.from(newParams.keys()).forEach((key) => {
        if (!reservedKeys.includes(key)) {
          newParams.delete(key);
        }
      });

      Object.entries(updatedFacets).forEach(([key, val]) => {
        if (val) {
          newParams.set(key, Array.isArray(val) ? val.join(',') : val);
        }
      });

      newParams.delete('page');

      router.push(`${pathname}?${newParams.toString()}`, { scroll: false });
    },
    [params, searchParams, router, pathname]
  );

  return {
    ...params,
    updateSearch,
    updateSort,
    updateFilter,
    updatePage,
    clearFilters,
    hasActiveFilters: filterCount > 0,
    filterCount,
    activeFilters,
    formattedSort,
  };
}
