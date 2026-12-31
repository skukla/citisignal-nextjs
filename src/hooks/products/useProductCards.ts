import useSWRInfinite from 'swr/infinite';
const useInfiniteQuery = useSWRInfinite;
import { graphqlFetcher } from '@/lib/graphql-fetcher';
import GET_PRODUCT_CARDS from '@/graphql/queries/GetProductCards.graphql';
import type { BaseProduct } from '@/types/commerce';

export interface ProductCardsResult {
  items: BaseProduct[];
  loading: boolean;
  error?: Error;
  hasMoreItems: boolean;
  loadMore: () => void;
  totalCount: number;
  facets?: Array<{
    title: string;
    key: string;
    type: string;
    options: Array<{
      id: string;
      name: string;
      count: number;
    }>;
  }>;
}

export type SortAttribute = 'RELEVANCE' | 'PRICE' | 'NAME';
export type SortDirection = 'ASC' | 'DESC';

export interface SortInput {
  attribute: SortAttribute;
  direction: SortDirection;
}

interface UseProductCardsOptions {
  phrase?: string;
  filter?: {
    categoryUrlKey?: string;
    facets?: Record<string, string | string[]>;
    manufacturer?: string;
    memory?: string[];
    color?: string[];
    price?: string[];
    onSaleOnly?: boolean;
  };
  sort?: SortInput;
  limit?: number;
  facets?: boolean;
}

export function useProductCards(options: UseProductCardsOptions | null = {}): ProductCardsResult {
  const { phrase, filter, sort, limit = 12 } = options || {};

  const getKey = (
    pageIndex: number,
    previousPageData: { Citisignal_productCards?: { items?: unknown[] } } | null
  ) => {
    if (!options) {
      return null;
    }

    if (previousPageData && !previousPageData.Citisignal_productCards?.items?.length) {
      return null;
    }

    return ['productCards', phrase, filter, sort, limit, pageIndex + 1];
  };

  const { data, error, size, setSize, isLoading } = useInfiniteQuery(
    getKey,
    (key) => {
      const [, phrase, filter, sort, limit, page] = key;
      return graphqlFetcher(GET_PRODUCT_CARDS, { phrase, filter, sort, limit, page });
    },
    { revalidateOnFocus: false }
  );

  const allItems =
    data?.flatMap((page) => {
      if (page && typeof page === 'object' && page !== null && 'Citisignal_productCards' in page) {
        return (
          (page as { Citisignal_productCards?: { items?: BaseProduct[] } }).Citisignal_productCards
            ?.items || []
        );
      }
      return [];
    }) || [];
  const latestPage = data?.[data.length - 1];
  const hasMoreItems =
    latestPage &&
    typeof latestPage === 'object' &&
    latestPage !== null &&
    'Citisignal_productCards' in latestPage
      ? (latestPage as { Citisignal_productCards?: { hasMoreItems?: boolean } })
          .Citisignal_productCards?.hasMoreItems || false
      : false;
  const totalCount =
    latestPage &&
    typeof latestPage === 'object' &&
    latestPage !== null &&
    'Citisignal_productCards' in latestPage
      ? (latestPage as { Citisignal_productCards?: { totalCount?: number } })
          .Citisignal_productCards?.totalCount || 0
      : 0;
  const productFacets =
    latestPage &&
    typeof latestPage === 'object' &&
    latestPage !== null &&
    'Citisignal_productCards' in latestPage
      ? (
          latestPage as {
            Citisignal_productCards?: {
              facets?: Array<{
                title: string;
                key: string;
                type: string;
                options: Array<{ id: string; name: string; count: number }>;
              }>;
            };
          }
        ).Citisignal_productCards?.facets
      : undefined;

  return {
    items: allItems as BaseProduct[],
    loading: isLoading,
    error,
    hasMoreItems,
    loadMore: () => setSize(size + 1),
    totalCount,
    facets: productFacets,
  };
}
