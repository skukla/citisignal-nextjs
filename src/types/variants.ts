export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'yellow'
  | 'danger';

export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type StatusVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

export type ProductVariant = 'new' | 'popular' | 'sale' | 'discount' | 'sold-out';

export type ColorVariant = 'gray' | 'purple' | 'blue' | 'green' | 'yellow' | 'red';

export type BadgeVariant = StatusVariant | ProductVariant | ColorVariant;

export type InputVariant = 'default' | 'newsletter' | 'search';

export type LinkVariant = 'text' | 'button' | 'icon';

export type NavigationVariant = 'desktop' | 'mobile';
