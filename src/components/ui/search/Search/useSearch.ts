'use client';

import type { SearchContextValue, SearchResult } from './Search.types';
import { useSearchPanel } from './useSearchPanel';
import { useSearchLogic } from './useSearchLogic';

export type UseSearchReturn = SearchContextValue;

export function useSearch(): UseSearchReturn {
  const { isOpen, toggle, close, panelRef } = useSearchPanel();
  const { query, results, isLoading, setQuery, selectResult } = useSearchLogic();

  const handleSelectResult = (result: SearchResult) => {
    selectResult(result);
    close();
    setQuery('');
  };

  return {
    isOpen,
    query,
    results,
    isLoading,
    toggle,
    close,
    setQuery,
    selectResult: handleSelectResult,
    panelRef,
  };
}
