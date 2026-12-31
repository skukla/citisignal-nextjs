import {
  ProductDetailBackground,
  ProductDetailContainer,
  ProductDetailLayout,
} from './structure/ProductDetailStructure';
import { ProductDetailBreadcrumbs } from './structure/ProductDetailBreadcrumbs';

import { ProductDetailGallery } from './gallery/ProductDetailGallery';

import { ProductDetailInfo } from './info/ProductDetailInfo';
import { ProductDetailHeader } from './info/ProductDetailHeader';
import { ProductDetailPrice } from './info/ProductDetailPrice';
import { ProductDetailVariants } from './info/ProductDetailVariants';
import { ProductDetailActions } from './info/ProductDetailActions';

import { ProductDetailTabs } from './tabs/ProductDetailTabs';
import { ProductDetailDescription } from './tabs/ProductDetailDescription';
import { ProductDetailSpecifications } from './tabs/ProductDetailSpecifications';
import { ProductDetailReviews } from './tabs/ProductDetailReviews';

import { ProductDetailRelatedProducts } from './related/ProductDetailRelatedProducts';

export const ProductDetail = {
  Background: ProductDetailBackground,
  Container: ProductDetailContainer,
  Layout: ProductDetailLayout,
  Breadcrumbs: ProductDetailBreadcrumbs,

  Gallery: ProductDetailGallery,

  Info: ProductDetailInfo,
  Header: ProductDetailHeader,
  Price: ProductDetailPrice,
  Variants: ProductDetailVariants,
  Actions: ProductDetailActions,

  Tabs: ProductDetailTabs,
  Description: ProductDetailDescription,
  Specifications: ProductDetailSpecifications,
  Reviews: ProductDetailReviews,

  RelatedProducts: ProductDetailRelatedProducts,
};

export { ProductDetailProvider } from './providers/ProductDetailProvider';
export { useProductDetail } from './providers/ProductDetailContext';

export { ProductDetailContent } from './ProductDetailContent';

export { ProductDetailSkeleton } from './states/ProductDetailSkeleton';
export { ProductDetailError } from './states/ProductDetailError';
export { ProductDetailNotFound } from './states/ProductDetailNotFound';

export type * from './types';
