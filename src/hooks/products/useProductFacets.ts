import useSWR from 'swr';
import { graphqlFetcher } from '@/lib/graphql-fetcher';
import GET_PRODUCT_FACETS from '@/graphql/queries/GetProductFacets.graphql';

export interface Facet {
  title: string;
  key: string;
  attributeCode: string;
  type: string;
  options: Array<{
    id: string;
    name: string;
    count: number;
  }>;
}

export interface ProductFacetsResult {
  facets: Facet[];
  totalCount: number;
  loading: boolean;
  error?: Error;
  isValidating?: boolean;
}

interface UseProductFacetsOptions {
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
}

export function useProductFacets(
  options: UseProductFacetsOptions | null = {}
): ProductFacetsResult {
  const { phrase, filter } = options || {};

  const key = options ? ['productFacets', phrase, filter] : null;

  const { data, error, isLoading, isValidating } = useSWR(
    key,
    () => graphqlFetcher(GET_PRODUCT_FACETS, { phrase, filter }),
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
      keepPreviousData: true,
    }
  );

  const facetsData =
    data && typeof data === 'object' && data !== null && 'Citisignal_productFacets' in data
      ? (data as { Citisignal_productFacets?: { facets?: Facet[] } }).Citisignal_productFacets
          ?.facets
      : undefined;

  return {
    facets: facetsData || [],
    totalCount:
      data && typeof data === 'object' && data !== null && 'Citisignal_productFacets' in data
        ? (data as { Citisignal_productFacets?: { totalCount?: number } }).Citisignal_productFacets
            ?.totalCount || 0
        : 0,
    loading: isLoading,
    error,
    isValidating,
  };
}
