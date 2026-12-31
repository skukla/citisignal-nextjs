'use client';

import { ReactNode } from 'react';

interface ProductPageSidebarProps {
  children: ReactNode;
}

export function ProductPageSidebar({ children }: ProductPageSidebarProps) {
  return <>{children}</>;
}
