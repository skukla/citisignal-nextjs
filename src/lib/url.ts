export function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}

export function isInternalUrl(url: string): boolean {
  return !isExternalUrl(url);
}

export function isValidUrl(url: string): boolean {
  if (!url || typeof url !== 'string') {
    return false;
  }

  if (isExternalUrl(url)) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  return url.startsWith('/') || url.startsWith('./') || url.startsWith('../') || !url.includes(' ');
}

export function sanitizeUrl(url: string): string {
  if (!url || typeof url !== 'string') {
    return '';
  }

  return url.trim();
}

export function getDomain(url: string): string {
  if (!isExternalUrl(url)) {
    return '';
  }

  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

export function ensureHttpsImageUrl(url: string): string {
  if (!url || typeof url !== 'string') {
    return '';
  }

  if (url.startsWith('https://') || !url.startsWith('http://')) {
    return url;
  }

  return url.replace(/^http:\/\//, 'https://');
}
