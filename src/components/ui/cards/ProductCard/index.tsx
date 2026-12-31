export { ProductCardRoot } from './ProductCardRoot';
export { ProductCardImage } from './ProductCardImage';
export { ProductCardBadges } from './ProductCardBadges';
export { ProductCardInfo } from './ProductCardInfo';
export { ProductCardPrice } from './ProductCardPrice';
export { ProductCardColors } from './ProductCardColors';
export { ProductCardActions } from './ProductCardActions';

import { ProductCardRoot } from './ProductCardRoot';
import { ProductCardImage } from './ProductCardImage';
import { ProductCardBadges } from './ProductCardBadges';
import { ProductCardInfo } from './ProductCardInfo';
import { ProductCardPrice } from './ProductCardPrice';
import { ProductCardColors } from './ProductCardColors';
import { ProductCardActions } from './ProductCardActions';
import type { ProductCardComponent } from './ProductCard.types';

const ProductCard: ProductCardComponent = {
  Root: ProductCardRoot,
  Image: ProductCardImage,
  Badges: ProductCardBadges,
  Info: ProductCardInfo,
  Price: ProductCardPrice,
  Colors: ProductCardColors,
  Actions: ProductCardActions,
};

export default ProductCard;

export { ProductCardProvider, useProductCard } from './ProductCardContext';
export { useWishlist } from './useWishlist';

export type * from './ProductCard.types';
