'use client';

import Breadcrumb from '@/components/ui/layout/Breadcrumb';
import { useProductFilters } from '../providers/ProductFilterContext';
import { useCategoryBreadcrumbs } from '@/hooks/navigation';
import { useNavigation } from '@/contexts/NavigationContext';
import { formatCategoryName } from '@/utils/url-state';
import { useMemo } from 'react';

export function ProductPageBreadcrumbs() {
  const { category } = useProductFilters();
  const { breadcrumbs: contextBreadcrumbs } = useNavigation();

  const hasContextBreadcrumbs = (contextBreadcrumbs?.items?.length ?? 0) > 0;

  const shouldFetchBreadcrumbs = !hasContextBreadcrumbs && category;
  const { data: dynamicBreadcrumbs } = useCategoryBreadcrumbs({
    categoryUrlKey: shouldFetchBreadcrumbs ? category : '',
  });

  const breadcrumbItems = useMemo(() => {
    const contextMatchesCategory = contextBreadcrumbs?.items?.some((item) =>
      item.urlPath?.includes(category || '')
    );
    const dynamicMatchesCategory = dynamicBreadcrumbs?.items?.some((item) =>
      item.urlPath?.includes(category || '')
    );

    if (hasContextBreadcrumbs && contextBreadcrumbs && contextMatchesCategory) {
      return contextBreadcrumbs.items.map((item) => ({
        name: item.name,
        href: item.urlPath === '/' ? undefined : item.urlPath,
      }));
    }

    if (category && dynamicBreadcrumbs?.items?.length > 0 && dynamicMatchesCategory) {
      return dynamicBreadcrumbs.items.map((item) => ({
        name: item.name,
        href: item.urlPath === '/' ? undefined : item.urlPath,
      }));
    }

    if (category) {
      return [{ name: formatCategoryName(category) }];
    }

    return [];
  }, [category, dynamicBreadcrumbs, hasContextBreadcrumbs, contextBreadcrumbs]);

  return <Breadcrumb items={breadcrumbItems} />;
}
