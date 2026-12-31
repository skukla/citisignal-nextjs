'use client';

import useSWR from 'swr';
import GetCategoryNavigationQuery from '@/graphql/queries/GetCategoryNavigation.graphql';
import { graphqlFetcher } from '@/lib/graphql-fetcher';

interface NavItem {
  href: string;
  label: string;
  category?: string;
}

interface FooterNavItem {
  href: string;
  label: string;
}

interface CategoryNavigationResult {
  headerNav: NavItem[];
  footerNav: FooterNavItem[];
}

interface CategoryNavigationResponse {
  Citisignal_categoryNavigation: CategoryNavigationResult;
}

interface UseCategoryNavigationOptions {
  rootCategoryId?: string;
  includeInactive?: boolean;
  enabled?: boolean;
}

export function useCategoryNavigation(options: UseCategoryNavigationOptions = {}) {
  const { rootCategoryId, includeInactive = false, enabled = true } = options;

  const variables = {
    rootCategoryId,
    includeInactive,
  };

  const { data, error, mutate } = useSWR<CategoryNavigationResponse>(
    enabled ? ['Citisignal_categoryNavigation', variables] : null,
    () => graphqlFetcher<CategoryNavigationResponse>(GetCategoryNavigationQuery, variables),
    {
      dedupingInterval: 3600000,
      revalidateOnFocus: false,
      revalidateIfStale: false,
      keepPreviousData: true,
    }
  );

  return {
    data: data?.Citisignal_categoryNavigation || null,
    error,
    loading: !data && !error,
    mutate,
  };
}
