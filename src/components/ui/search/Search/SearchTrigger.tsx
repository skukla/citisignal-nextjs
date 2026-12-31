'use client';

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Button from '@/components/ui/foundations/Button';
import type { SearchTriggerProps } from './Search.types';
import { useSearchContext } from './SearchRoot';

export function SearchTrigger({ ...props }: SearchTriggerProps) {
  const { toggle } = useSearchContext();

  return (
    <Button
      variant="ghost"
      size="sm"
      leftIcon={MagnifyingGlassIcon}
      onClick={toggle}
      className="focus:ring-0 focus:ring-offset-0"
      aria-label="Search products"
      {...props}
    />
  );
}
