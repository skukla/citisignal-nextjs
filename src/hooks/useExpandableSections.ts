'use client';

import { useState, useCallback } from 'react';

export interface UseExpandableSectionsOptions {
  initialSections?: Record<string, boolean>;
  defaultExpanded?: boolean;
}

export interface UseExpandableSectionsReturn {
  expandedSections: Record<string, boolean>;
  toggleSection: (key: string) => void;
  expandSection: (key: string) => void;
  collapseSection: (key: string) => void;
  expandAll: (keys: string[]) => void;
  collapseAll: (keys: string[]) => void;
}

export function useExpandableSections(
  options: UseExpandableSectionsOptions = {}
): UseExpandableSectionsReturn {
  const { initialSections = {}, defaultExpanded = true } = options;

  const [expandedSections, setExpandedSections] =
    useState<Record<string, boolean>>(initialSections);

  const toggleSection = useCallback(
    (key: string) => {
      setExpandedSections((prev) => ({
        ...prev,
        [key]: prev[key] !== undefined ? !prev[key] : !defaultExpanded,
      }));
    },
    [defaultExpanded]
  );

  const expandSection = useCallback((key: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [key]: true,
    }));
  }, []);

  const collapseSection = useCallback((key: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [key]: false,
    }));
  }, []);

  const expandAll = useCallback((keys: string[]) => {
    setExpandedSections((prev) => {
      const newState = { ...prev };
      keys.forEach((key) => {
        newState[key] = true;
      });
      return newState;
    });
  }, []);

  const collapseAll = useCallback((keys: string[]) => {
    setExpandedSections((prev) => {
      const newState = { ...prev };
      keys.forEach((key) => {
        newState[key] = false;
      });
      return newState;
    });
  }, []);

  return {
    expandedSections,
    toggleSection,
    expandSection,
    collapseSection,
    expandAll,
    collapseAll,
  };
}
