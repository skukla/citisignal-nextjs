import Link from 'next/link';
import Card from '@/components/ui/cards/Card';
import { ProductCardRootProps } from './ProductCard.types';
import { ProductCardProvider } from './ProductCardContext';

export function ProductCardRoot({ product, className, children }: ProductCardRootProps) {
  return (
    <ProductCardProvider product={product}>
      <Card
        as={Link}
        href={`/${product.urlKey}`}
        interactive
        className={className}
        data-inspector-component="ProductCard"
      >
        {children}
      </Card>
    </ProductCardProvider>
  );
}
