interface CacheOptions {
  ttl?: number;
  key?: string;
}

const DEFAULT_TTL = 5 * 60 * 1000;
const CACHE_VERSION = 'v1';

export function getCacheKey(key: string, prefix?: string): string {
  const parts = [CACHE_VERSION];
  if (prefix) parts.push(prefix);
  parts.push(key);
  return parts.join(':');
}

export function isStale(timestamp: number, ttl = DEFAULT_TTL): boolean {
  return Date.now() - timestamp > ttl;
}

export function getFromCache<T>(key: string, options?: CacheOptions): T | null {
  if (typeof window === 'undefined') return null;

  try {
    const cacheKey = getCacheKey(key, options?.key);
    const cached = localStorage.getItem(cacheKey);

    if (!cached) return null;

    const { data, timestamp } = JSON.parse(cached);

    if (isStale(timestamp, options?.ttl)) {
      localStorage.removeItem(cacheKey);
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

export function setInCache<T>(key: string, data: T, options?: CacheOptions): void {
  if (typeof window === 'undefined') return;

  try {
    const cacheKey = getCacheKey(key, options?.key);
    const cacheData = {
      data,
      timestamp: Date.now(),
      version: CACHE_VERSION,
    };

    localStorage.setItem(cacheKey, JSON.stringify(cacheData));
  } catch {}
}

export function clearCache(key: string, prefix?: string): void {
  if (typeof window === 'undefined') return;

  try {
    const cacheKey = getCacheKey(key, prefix);
    localStorage.removeItem(cacheKey);
  } catch {}
}

export function clearAllCache(prefix?: string): void {
  if (typeof window === 'undefined') return;

  try {
    const keys = Object.keys(localStorage);
    const cachePrefix = prefix ? `${CACHE_VERSION}:${prefix}` : CACHE_VERSION;

    keys.forEach((key) => {
      if (key.startsWith(cachePrefix)) {
        localStorage.removeItem(key);
      }
    });
  } catch {}
}

export function createCacheKeyFromObject(obj: Record<string, unknown>): string {
  const sorted = Object.keys(obj)
    .sort()
    .reduce(
      (result, key) => {
        if (obj[key] !== undefined && obj[key] !== null) {
          result[key] = obj[key];
        }
        return result;
      },
      {} as Record<string, unknown>
    );

  return JSON.stringify(sorted);
}
