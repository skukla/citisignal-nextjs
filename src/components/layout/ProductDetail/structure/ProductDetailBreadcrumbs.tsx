import { useProductDetail } from '../providers/ProductDetailContext';
import Breadcrumb from '@/components/ui/layout/Breadcrumb';
import type { ProductDetailBreadcrumbsProps } from '../types';

export function ProductDetailBreadcrumbs({ className }: ProductDetailBreadcrumbsProps) {
  const { product, loading } = useProductDetail();

  if (loading || !product?.breadcrumbs?.items?.length) {
    return null;
  }

  const breadcrumbItems = product.breadcrumbs.items.map((item) => ({
    name: item.name,
    href: item.urlPath === '/' ? undefined : item.urlPath,
  }));

  return (
    <div className={className}>
      <Breadcrumb items={breadcrumbItems} />
    </div>
  );
}
