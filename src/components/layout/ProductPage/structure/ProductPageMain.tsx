'use client';

import { ReactNode } from 'react';

interface ProductPageMainProps {
  children: ReactNode;
}

export function ProductPageMain({ children }: ProductPageMainProps) {
  return <div className="min-w-0 w-full">{children}</div>;
}
