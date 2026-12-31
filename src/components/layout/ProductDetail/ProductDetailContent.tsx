import { useState, useCallback } from 'react';
import { useProductDetail } from './providers/ProductDetailContext';
import { ProductDetail } from './index';
import { ProductDetailSkeleton } from './states/ProductDetailSkeleton';
import { ProductDetailError } from './states/ProductDetailError';
import { ProductDetailNotFound } from './states/ProductDetailNotFound';
import type { ProductDetail as ProductDetailType } from '@/types/commerce';

interface ProductDetailContentProps {
  productSlug: string;
}

export function ProductDetailContent({ productSlug }: ProductDetailContentProps) {
  const { product, loading, error } = useProductDetail();
  const [selectedVariant, setSelectedVariant] = useState<
    NonNullable<ProductDetailType['variants']>[0] | null
  >(null);

  const handleVariantChange = useCallback(
    (variant: NonNullable<ProductDetailType['variants']>[0] | null) => {
      setSelectedVariant(variant);
    },
    []
  );

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error) {
    return <ProductDetailError error={error} />;
  }

  if (!product) {
    return <ProductDetailNotFound productSlug={productSlug} />;
  }

  return (
    <ProductDetail.Background color="white">
      <ProductDetail.Container>
        <div className="mb-6">
          <ProductDetail.Breadcrumbs />
        </div>

        <ProductDetail.Layout>
          <ProductDetail.Gallery selectedVariant={selectedVariant} />
          <ProductDetail.Info onVariantChange={handleVariantChange} />
        </ProductDetail.Layout>

        <ProductDetail.Tabs>
          <ProductDetail.Description />
          <ProductDetail.Specifications />
        </ProductDetail.Tabs>
      </ProductDetail.Container>
    </ProductDetail.Background>
  );
}
