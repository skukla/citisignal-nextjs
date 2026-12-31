import useSWRInfinite from 'swr/infinite';
const useInfiniteQuery = useSWRInfinite;
import { graphqlFetcher } from '@/lib/graphql-fetcher';
import GET_PRODUCT_SEARCH_FILTER from '@/graphql/queries/GetProductSearchFilter.graphql';
import type { BaseProduct } from '@/types/commerce';

export interface ProductSearchFilterResult {
  items: BaseProduct[];
  loading: boolean;
  error?: Error;
  hasMoreItems: boolean;
  loadMore: () => void;
  totalCount: number;

  facets: Array<{
    title: string;
    key: string;
    type: string;
    options: Array<{
      id: string;
      name: string;
      count: number;
    }>;
  }>;

  isValidating?: boolean;
}

export type SortAttribute = 'RELEVANCE' | 'PRICE' | 'NAME';
export type SortDirection = 'ASC' | 'DESC';

export interface SortInput {
  attribute: SortAttribute;
  direction: SortDirection;
}

interface UseProductSearchFilterOptions {
  phrase?: string;
  filter?: {
    categoryUrlKey?: string;
    manufacturer?: string;
    memory?: string[];
    color?: string[];
    price?: string[];
    onSaleOnly?: boolean;
  };
  sort?: SortInput;
  limit?: number;
}

export function useProductSearchFilter(
  options: UseProductSearchFilterOptions | null = {}
): ProductSearchFilterResult {
  const { phrase, filter, sort, limit = 12 } = options || {};

  const getKey = (
    pageIndex: number,
    previousPageData: {
      Citisignal_productSearchFilter?: {
        products?: { items?: unknown[] };
      };
    } | null
  ) => {
    if (!options) {
      return null;
    }

    if (
      previousPageData &&
      !previousPageData.Citisignal_productSearchFilter?.products?.items?.length
    ) {
      return null;
    }

    return ['productSearchFilter', phrase, filter, sort, limit, pageIndex + 1];
  };

  const { data, error, size, setSize, isLoading, isValidating } = useInfiniteQuery(
    getKey,
    (key) => {
      const [, phrase, filter, sort, limit, page] = key;
      return graphqlFetcher(GET_PRODUCT_SEARCH_FILTER, {
        phrase,
        filter,
        sort,
        limit,
        page,
      });
    },
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  const allItems =
    data?.flatMap((page) => {
      if (
        page &&
        typeof page === 'object' &&
        page !== null &&
        'Citisignal_productSearchFilter' in page
      ) {
        const filterData = (
          page as { Citisignal_productSearchFilter?: { products?: { items?: BaseProduct[] } } }
        ).Citisignal_productSearchFilter;
        return filterData?.products?.items || [];
      }
      return [];
    }) || [];

  const latestPage = data?.[data.length - 1];
  const searchFilterData =
    latestPage &&
    typeof latestPage === 'object' &&
    latestPage !== null &&
    'Citisignal_productSearchFilter' in latestPage
      ? ((latestPage as { Citisignal_productSearchFilter?: unknown })
          .Citisignal_productSearchFilter as {
          products?: { hasMoreItems?: boolean; totalCount?: number };
          facets?: {
            facets?: Array<{
              title: string;
              key: string;
              type: string;
              options: Array<{ id: string; name: string; count: number }>;
            }>;
          };
        })
      : undefined;

  const hasMoreItems = searchFilterData?.products?.hasMoreItems || false;
  const totalCount = searchFilterData?.products?.totalCount || 0;

  const facets = searchFilterData?.facets?.facets || [];

  return {
    items: allItems as BaseProduct[],
    loading: isLoading,
    error,
    hasMoreItems,
    loadMore: () => setSize(size + 1),
    totalCount,

    facets: facets as Array<{
      title: string;
      key: string;
      type: string;
      options: Array<{ id: string; name: string; count: number }>;
    }>,

    isValidating,
  };
}
