import { ProductPageBackground } from './structure/ProductPageBackground';
import { ProductPageContainer } from './structure/ProductPageContainer';
import { ProductPageLayout } from './structure/ProductPageLayout';
import { ProductPageSidebar } from './structure/ProductPageSidebar';
import { ProductPageMain } from './structure/ProductPageMain';
import { ProductPageBreadcrumbs } from './structure/ProductPageBreadcrumbs';
import { ProductPageHeader } from './structure/ProductPageHeader';

import { ProductPageToolbar } from './toolbar/ProductPageToolbar';
import { ProductPageSearch } from './toolbar/ProductPageSearch';
import { ProductPageSort } from './toolbar/ProductPageSort';
import { ProductPageResultCount } from './toolbar/ProductPageResultCount';
import { ProductPageMobileFilterButton } from './toolbar/ProductPageMobileFilterButton';
import { ProductPageFilters } from './toolbar/ProductPageFilters';

import { ProductPageContent } from './products/ProductPageContent';
import { ProductPageLoadMore } from './products/ProductPageLoadMore';
import { ProductPageContentSections } from './products/ProductPageContentSections';

import { ProductPageNewsletter } from './states/ProductPageNewsletter';

export const ProductPage = {
  Background: ProductPageBackground,
  Container: ProductPageContainer,
  Layout: ProductPageLayout,
  Sidebar: ProductPageSidebar,
  Main: ProductPageMain,

  Breadcrumbs: ProductPageBreadcrumbs,
  Header: ProductPageHeader,

  Toolbar: ProductPageToolbar,
  Search: ProductPageSearch,
  Sort: ProductPageSort,
  ResultCount: ProductPageResultCount,
  MobileFilterButton: ProductPageMobileFilterButton,

  Filters: ProductPageFilters,

  Content: ProductPageContent,

  LoadMore: ProductPageLoadMore,

  ContentSections: ProductPageContentSections,
  Newsletter: ProductPageNewsletter,
};

export { ProductPageProvider } from './providers/ProductPageProvider';
export { useProductData } from './providers/ProductDataContext';
export { useProductFilters } from './providers/ProductFilterContext';
export { useProductUI } from './providers/ProductUIContext';
export { useProductPage } from './hooks/useProductPage';
export type { PageData } from './types';
