import useSWR from 'swr';
import { graphqlFetcher } from '@/lib/graphql-fetcher';
import GET_SEARCH_SUGGESTIONS from '@/graphql/queries/GetSearchSuggestions.graphql';

export interface ProductSuggestion {
  id: string;
  name: string;
  sku: string;
  urlKey: string;
  price: string | null;
  image: string | null;
}

export interface SearchSuggestionsResult {
  suggestions: ProductSuggestion[];
  loading: boolean;
  error?: Error;
  totalCount: number;
}

interface UseSearchSuggestionsOptions {
  phrase: string;
  enabled?: boolean;
}

export function useSearchSuggestions({
  phrase,
  enabled = true,
}: UseSearchSuggestionsOptions): SearchSuggestionsResult {
  const shouldFetch = enabled && phrase && phrase.length >= 2;

  const { data, error, isLoading } = useSWR(
    shouldFetch ? ['searchSuggestions', phrase] : null,
    () => graphqlFetcher(GET_SEARCH_SUGGESTIONS, { phrase }),
    {
      revalidateOnFocus: false,
      dedupingInterval: 500,
      keepPreviousData: true,
    }
  );

  return {
    suggestions:
      data && typeof data === 'object' && data !== null && 'Citisignal_searchSuggestions' in data
        ? (data as { Citisignal_searchSuggestions?: { suggestions?: ProductSuggestion[] } })
            .Citisignal_searchSuggestions?.suggestions || []
        : [],
    loading: isLoading,
    error,
    totalCount:
      data && typeof data === 'object' && data !== null && 'Citisignal_searchSuggestions' in data
        ? (data as { Citisignal_searchSuggestions?: { totalCount?: number } })
            .Citisignal_searchSuggestions?.totalCount || 0
        : 0,
  };
}
