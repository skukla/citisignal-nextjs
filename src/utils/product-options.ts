import type { ProductDetail } from '@/types/commerce';

export type ConfigurableOption = NonNullable<ProductDetail['configurable_options']>[0];

export function isColorAttribute(option: ConfigurableOption): boolean {
  return option.attribute_code === 'cs_color' || option.label.toLowerCase().includes('color');
}

export function getSwatchColor(value: ConfigurableOption['values'][0]): string {
  return value.swatch_data?.value || value.value;
}

export function areAllOptionsSelected(
  selectedOptions: Record<string, string>,
  configurableOptions: ConfigurableOption[]
): boolean {
  return configurableOptions.every((option) => selectedOptions[option.attribute_code]);
}
