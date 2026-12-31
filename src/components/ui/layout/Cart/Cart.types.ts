import { ReactNode } from 'react';
import type { BaseComponentProps } from '@/types/ui';

export interface CartItemOption {
  attributeCode: string;
  label: string;
  value: string;
  valueLabel: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  quantity: number;
  imageUrl?: string;
  selectedOptions?: CartItemOption[];
  variantId?: string;
}

export interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  isLoading: boolean;

  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;

  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export interface CartRootProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export interface CartHeaderProps extends BaseComponentProps {
  title?: string;
}

export interface CartBodyProps extends BaseComponentProps {
  emptyStateIcon?: React.ElementType;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
}

export interface CartItemProps extends BaseComponentProps {
  item: CartItem;
}

export interface CartFooterProps extends BaseComponentProps {
  showShippingNote?: boolean;
  checkoutLabel?: string;
}

export function generateVariantId(productId: string, selectedOptions?: CartItemOption[]): string {
  if (!selectedOptions || selectedOptions.length === 0) {
    return productId;
  }

  const optionString = selectedOptions
    .sort((a, b) => a.attributeCode.localeCompare(b.attributeCode))
    .map((option) => `${option.attributeCode}-${option.value}`)
    .join('-');

  return `${productId}-${optionString}`;
}

export function formatCartItemName(name: string, selectedOptions?: CartItemOption[]): string {
  if (!selectedOptions || selectedOptions.length === 0) {
    return name;
  }

  const optionsText = selectedOptions.map((option) => option.valueLabel).join(', ');

  return `${name} (${optionsText})`;
}

export function isCartItem(item: unknown): item is CartItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    'name' in item &&
    'price' in item &&
    'quantity' in item
  );
}

export function isValidCartItemOption(option: unknown): option is CartItemOption {
  return (
    typeof option === 'object' &&
    option !== null &&
    'attributeCode' in option &&
    'label' in option &&
    'value' in option &&
    'valueLabel' in option
  );
}

export function getVariantCartImage(
  product: unknown,
  selectedOptions: CartItemOption[]
): string | undefined {
  const productData = product as {
    thumbnail?: { url: string };
    image?: { url: string };
    variants?: Array<{
      attributes?: Record<string, string>;
      image?: { url: string };
    }>;
  };

  if (!productData || !selectedOptions || selectedOptions.length === 0) {
    return productData?.thumbnail?.url || productData?.image?.url;
  }

  const matchingVariant = productData.variants?.find((variant) => {
    if (!variant.attributes) return false;

    return selectedOptions.every(
      (option) => variant.attributes?.[option.attributeCode] === option.value
    );
  });

  return matchingVariant?.image?.url || productData?.thumbnail?.url || productData?.image?.url;
}

function parsePrice(priceString: string): number {
  if (!priceString) return 0;

  const cleanPrice = priceString.replace(/[\$,]/g, '');
  return parseFloat(cleanPrice) || 0;
}

export function getVariantPriceValue(product: unknown, selectedOptions: CartItemOption[]): number {
  const productData = product as {
    priceValue?: number;
    price?: string;
    variants?: Array<{
      attributes?: Record<string, string>;
      priceValue?: number;
      price?: string;
    }>;
  };

  const fallbackPrice = productData?.priceValue ?? parsePrice(productData?.price || '0');

  if (!productData || !selectedOptions || selectedOptions.length === 0) {
    return fallbackPrice;
  }

  const matchingVariant = productData.variants?.find((variant) => {
    if (!variant.attributes) return false;

    return selectedOptions.every(
      (option) => variant.attributes?.[option.attributeCode] === option.value
    );
  });

  if (matchingVariant) {
    return matchingVariant.priceValue ?? parsePrice(matchingVariant.price || '0');
  }

  return fallbackPrice;
}

export function getVariantPrice(product: unknown, selectedOptions: CartItemOption[]): string {
  const productData = product as {
    price?: string;
    variants?: Array<{
      attributes?: Record<string, string>;
      price?: string;
    }>;
  };

  const fallbackPrice = productData?.price || '$0.00';

  if (!productData || !selectedOptions || selectedOptions.length === 0) {
    return fallbackPrice;
  }

  const matchingVariant = productData.variants?.find((variant) => {
    if (!variant.attributes) return false;

    return selectedOptions.every(
      (option) => variant.attributes?.[option.attributeCode] === option.value
    );
  });

  if (matchingVariant?.price) {
    return matchingVariant.price;
  }

  return fallbackPrice;
}
