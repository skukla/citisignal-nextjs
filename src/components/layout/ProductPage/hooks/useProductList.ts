import { useState, useEffect } from 'react';
import type { BaseProduct } from '@/types/commerce';

const VIEW_TRANSITION_DURATION = 300;

export type ViewMode = 'grid' | 'list';

interface UseProductListOptions {
  products?: BaseProduct[];
  initialViewMode?: ViewMode;
}

interface ProductListState {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isTransitioning: boolean;

  showMobileFilters: boolean;
  setShowMobileFilters: (show: boolean) => void;

  displayProducts: BaseProduct[];

  isEmpty: boolean;
  productCount: number;
}

export function useProductList({
  products = [],
  initialViewMode = 'grid',
}: UseProductListOptions = {}): ProductListState {
  const [viewMode, setViewModeState] = useState<ViewMode>(initialViewMode);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const savedView = localStorage.getItem('productViewMode') as ViewMode;
    if (savedView && (savedView === 'grid' || savedView === 'list')) {
      setViewModeState(savedView);
    }
  }, []);

  const setViewMode = (mode: ViewMode) => {
    setIsTransitioning(true);
    setViewModeState(mode);
    localStorage.setItem('productViewMode', mode);

    setTimeout(() => setIsTransitioning(false), VIEW_TRANSITION_DURATION);
  };

  return {
    viewMode,
    setViewMode,
    isTransitioning,

    showMobileFilters,
    setShowMobileFilters,

    displayProducts: products,

    isEmpty: products.length === 0,
    productCount: products.length,
  };
}
