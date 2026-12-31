import { twMerge } from 'tailwind-merge';
import Badge from '@/components/ui/foundations/Badge';

interface ProductBadgeProps {
  variant: 'new' | 'discount' | 'out-of-stock';
  discountPercent?: number;
}

export default function ProductBadge({ variant, discountPercent }: ProductBadgeProps) {
  let content = '';
  switch (variant) {
    case 'new':
      content = 'NEW';
      break;
    case 'discount':
      if (discountPercent) {
        content = `-${discountPercent}%`;
      }
      break;
    case 'out-of-stock':
      content = 'OUT OF STOCK';
      break;
  }

  if (!content) return null;

  const variantClasses = twMerge(
    'font-bold',
    variant === 'new' && 'bg-green-500 text-white',
    variant === 'discount' && 'bg-red-500 text-white',
    variant === 'out-of-stock' && 'bg-gray-500 text-white'
  );

  return (
    <Badge size="sm" className={variantClasses}>
      {content}
    </Badge>
  );
}
