import { useProductDetail } from '../providers/ProductDetailContext';
import { useCart } from '@/components/ui/layout/Cart/CartProvider';
import {
  generateVariantId,
  formatCartItemName,
  getVariantCartImage,
  getVariantPrice,
  getVariantPriceValue,
} from '@/components/ui/layout/Cart/Cart.types';
import Button from '@/components/ui/foundations/Button';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import type { ProductDetailActionsProps } from '../types';
import type { CartItemOption } from '@/components/ui/layout/Cart/Cart.types';

export function ProductDetailActions({
  className,
  selectedOptions = {},
  allAttributesSelected = true,
}: ProductDetailActionsProps) {
  const { product, loading } = useProductDetail();
  const { addItem } = useCart();

  if (loading) {
    return (
      <div className={className}>
        <div className="space-y-3">
          <div className="h-12 w-full animate-pulse rounded bg-gray-200" />
          <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const cartItemOptions: CartItemOption[] = Object.entries(selectedOptions).map(
    ([attributeCode, value]) => {
      const configurableOption = product.configurable_options?.find(
        (opt) => opt.attribute_code === attributeCode
      );
      const optionValue = configurableOption?.values.find((val) => val.value === value);

      return {
        attributeCode,
        label: configurableOption?.label || attributeCode,
        value: value as string,
        valueLabel: optionValue?.label || (value as string),
      };
    }
  );

  const findMatchingVariant = () => {
    if (!product?.variants || cartItemOptions.length === 0) {
      return null;
    }

    return product.variants.find((variant) => {
      if (!variant.attributes) return false;
      return cartItemOptions.every(
        (option) => variant.attributes?.[option.attributeCode] === option.value
      );
    });
  };

  const handleAddToCart = () => {
    if (!product || isAddToCartDisabled) return;

    const variantId = generateVariantId(product.id, cartItemOptions);
    const displayName = formatCartItemName(product.name, cartItemOptions);

    const variantDisplayPrice = getVariantPrice(product, cartItemOptions);
    const variantNumericPrice = getVariantPriceValue(product, cartItemOptions);

    const matchingVariant = findMatchingVariant();
    const productSku = matchingVariant?.sku || product.sku;

    addItem({
      id: productSku,
      name: displayName,
      price: variantDisplayPrice,
      priceValue: variantNumericPrice,
      imageUrl: getVariantCartImage(product, cartItemOptions),
      selectedOptions: cartItemOptions.length > 0 ? cartItemOptions : undefined,
      variantId,
    });
  };

  const isWishlistedProduct = false;
  const handleToggleWishlist = () => console.log('Toggle wishlist:', product.id);

  const hasConfigurableOptions =
    product.configurable_options && product.configurable_options.length > 0;

  const isAddToCartDisabled =
    !product.inStock || (hasConfigurableOptions && !allAttributesSelected);

  const getButtonText = () => {
    if (!product.inStock) return 'Out of Stock';
    return 'Add to Cart';
  };

  return (
    <div data-inspector-component="ProductDetailActions" className={className}>
      <div className="space-y-3">
        <Button
          onClick={handleAddToCart}
          disabled={isAddToCartDisabled}
          variant="primary"
          size="lg"
          className="w-full"
        >
          {getButtonText()}
        </Button>

        <Button onClick={handleToggleWishlist} variant="secondary" size="md" className="w-full">
          {isWishlistedProduct ? (
            <>
              <HeartIconSolid className="h-5 w-5 text-red-500" />
              Remove from Wishlist
            </>
          ) : (
            <>
              <HeartIcon className="h-5 w-5" />
              Add to Wishlist
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
