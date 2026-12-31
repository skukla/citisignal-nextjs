'use client';

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';

export interface NavigationData {
  headerNav: Array<{
    href: string;
    label: string;
    category: string;
  }>;
  footerNav: Array<{
    href: string;
    label: string;
  }>;
}

export interface BreadcrumbData {
  items: Array<{
    name: string;
    urlPath: string;
  }>;
}

interface NavigationContextValue {
  navigation: NavigationData | null;
  breadcrumbs: BreadcrumbData | null;

  setNavigation: (data: NavigationData | null, dataSource?: 'unified' | 'standalone') => void;
  setBreadcrumbs: (data: BreadcrumbData | null) => void;

  isLoadingFromUnified: boolean;
  setIsLoadingFromUnified: (loading: boolean) => void;

  lastUpdated: number | null;
  source: 'unified' | 'standalone' | 'cache' | null;

  isStale: () => boolean;

  clearCache: () => void;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

const CACHE_KEY = 'citisignal_navigation_cache';
const CACHE_DISABLED_KEY = 'citisignal_cache_disabled';
const CACHE_TTL = 5 * 60 * 1000;

interface NavigationProviderProps {
  children: ReactNode;
  initialNavigation?: NavigationData;
  initialBreadcrumbs?: BreadcrumbData;
}

export function NavigationProvider({ children, initialNavigation }: NavigationProviderProps) {
  const [navigation, setNavigationState] = useState<NavigationData | null>(null);
  const [breadcrumbs, setBreadcrumbsState] = useState<BreadcrumbData | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [source, setSource] = useState<'unified' | 'standalone' | 'cache' | null>(null);
  const [isLoadingFromUnified, setIsLoadingFromUnified] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (initialNavigation) {
      setNavigationState(initialNavigation);
      setSource('unified');
      setLastUpdated(Date.now());
      return;
    }

    const cacheDisabled = localStorage.getItem(CACHE_DISABLED_KEY) === 'true';
    if (cacheDisabled) return;

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { navigation: cachedNav, timestamp } = JSON.parse(cached);
        const age = Date.now() - timestamp;

        if (age < CACHE_TTL) {
          setNavigationState(cachedNav);
          setSource('cache');
          setLastUpdated(timestamp);
        }
      }
    } catch {}
  }, [initialNavigation]);

  useEffect(() => {
    if (navigation && typeof window !== 'undefined' && source !== 'cache') {
      const cacheDisabled = localStorage.getItem(CACHE_DISABLED_KEY) === 'true';
      if (!cacheDisabled) {
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              navigation,
              timestamp: lastUpdated || Date.now(),
            })
          );
        } catch {}
      }
    }
  }, [navigation, lastUpdated, source]);

  const setNavigation = useCallback(
    (data: NavigationData | null, dataSource: 'unified' | 'standalone' = 'unified') => {
      setNavigationState(data);
      setSource(dataSource);
      setLastUpdated(Date.now());
    },
    []
  );

  const setBreadcrumbs = useCallback((data: BreadcrumbData | null) => {
    setBreadcrumbsState(data);
  }, []);

  const isStale = useCallback(() => {
    if (!lastUpdated) return true;
    return Date.now() - lastUpdated > CACHE_TTL;
  }, [lastUpdated]);

  const clearCache = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(CACHE_KEY);
      } catch (e) {
        console.error('Failed to clear navigation cache:', e);
      }
    }

    setNavigationState(null);
    setBreadcrumbsState(null);
    setLastUpdated(null);
    setSource(null);
    setIsLoadingFromUnified(false);
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        navigation,
        breadcrumbs,
        setNavigation,
        setBreadcrumbs,
        isLoadingFromUnified,
        setIsLoadingFromUnified,
        lastUpdated,
        source,
        isStale,
        clearCache,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
}
