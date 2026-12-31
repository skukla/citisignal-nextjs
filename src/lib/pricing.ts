export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function parsePrice(priceString: string): number {
  if (!priceString) return 0;
  const cleaned = priceString.replace(/[^0-9.]/g, '');
  return parseFloat(cleaned) || 0;
}

export function calculateDiscountPercentage(
  originalPrice: string | number,
  salePrice: string | number
): number {
  const original = typeof originalPrice === 'string' ? parsePrice(originalPrice) : originalPrice;
  const sale = typeof salePrice === 'string' ? parsePrice(salePrice) : salePrice;

  if (!original || !sale || sale >= original) return 0;
  return Math.round(((original - sale) / original) * 100);
}

export function isSalePrice(
  originalPrice?: string | number | null,
  currentPrice?: string | number | null
): boolean {
  if (!originalPrice || !currentPrice) return false;
  const original = typeof originalPrice === 'string' ? parsePrice(originalPrice) : originalPrice;
  const current = typeof currentPrice === 'string' ? parsePrice(currentPrice) : currentPrice;
  return original > current;
}
