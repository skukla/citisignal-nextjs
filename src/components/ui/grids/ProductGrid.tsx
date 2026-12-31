'use client';

import Grid from './Grid';
import ProductCard, {
  ProductCardImage,
  ProductCardBadges,
  ProductCardInfo,
  ProductCardPrice,
  ProductCardColors,
  ProductCardActions,
} from '@/components/ui/cards/ProductCard';
import EmptyState from '@/components/ui/feedback/EmptyState';
import type { ProductType } from '@/components/ui/cards/ProductCard/ProductCard.types';
import type { BaseProduct } from '@/types/commerce';
import type { GridGap, ResponsiveValue } from '@/types/grid';
import type { HeroIcon } from '@/types/hero-icons';

interface ProductGridProps {
  products: (ProductType | BaseProduct)[];
  columns?: ResponsiveValue<number>;
  gap?: GridGap;
  className?: string;
  children?: React.ReactNode;
  priorityImageCount?: number;
  emptyState?: {
    icon?: HeroIcon;
    title?: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
  };
}

export default function ProductGrid({
  products,
  columns = {
    sm: 1,
    md: 2,
    lg: 3,
  },
  gap = 'md',
  className,
  children,
  priorityImageCount = 4,
  emptyState,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={emptyState?.icon}
        title={emptyState?.title || 'No results found'}
        description={emptyState?.description || 'Try adjusting your search or filter criteria.'}
        actionLabel={emptyState?.actionLabel}
        onAction={emptyState?.onAction}
      />
    );
  }

  return (
    <Grid columns={columns} gap={gap} className={className}>
      {products.map((product, index) => {
        const shouldPrioritize = index < priorityImageCount;

        return (
          <ProductCard.Root key={product.sku || product.id || `product-${index}`} product={product}>
            {children || (
              <>
                <ProductCardImage priority={shouldPrioritize} />
                <ProductCardBadges />
                <ProductCardInfo />
                <ProductCardColors />
                <ProductCardPrice />
                <ProductCardActions />
              </>
            )}
          </ProductCard.Root>
        );
      })}
    </Grid>
  );
}
