'use client';

import { use } from 'react';
import { ProductDetailProvider, ProductDetailContent } from '@/components/layout/ProductDetail';

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = use(params);

  return (
    <ProductDetailProvider productSlug={slug}>
      <ProductDetailContent productSlug={slug} />
    </ProductDetailProvider>
  );
}
