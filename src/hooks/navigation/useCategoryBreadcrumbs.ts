'use client';

import useSWR from 'swr';
import GetCategoryBreadcrumbsQuery from '@/graphql/queries/GetCategoryBreadcrumbs.graphql';
import { graphqlFetcher } from '@/lib/graphql-fetcher';

export interface BreadcrumbItem {
  categoryId?: string;
  name: string;
  urlPath: string;
  level: number;
}

interface CategoryBreadcrumbsResult {
  items: BreadcrumbItem[];
}

interface CategoryBreadcrumbsResponse {
  Citisignal_categoryBreadcrumbs: CategoryBreadcrumbsResult;
}

interface UseCategoryBreadcrumbsOptions {
  categoryUrlKey: string;
}

export function useCategoryBreadcrumbs(options: UseCategoryBreadcrumbsOptions) {
  const { categoryUrlKey } = options;

  const variables = {
    categoryUrlKey,
  };

  const { data, error, mutate } = useSWR<CategoryBreadcrumbsResponse>(
    categoryUrlKey ? ['Citisignal_categoryBreadcrumbs', variables] : null,
    () => graphqlFetcher<CategoryBreadcrumbsResponse>(GetCategoryBreadcrumbsQuery, variables),
    {
      dedupingInterval: 3600000,
      revalidateOnFocus: false,
      revalidateIfStale: false,
      keepPreviousData: true,
    }
  );

  return {
    data: data?.Citisignal_categoryBreadcrumbs || { items: [] },
    error,
    loading: !data && !error,
    mutate,
  };
}
