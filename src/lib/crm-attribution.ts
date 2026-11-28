const trackingKeys = ['utm_source', 'utm_campaign'] as const;
const storageKey = 'spacar.website-attribution';

export function getWebsiteAttribution(): Record<string, string> {
  let saved: Record<string, string> = {};
  try {
    const parsed = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
    if (parsed && typeof parsed === 'object') {
      for (const key of trackingKeys) if (typeof parsed[key] === 'string') saved[key] = parsed[key].slice(0, 300);
    }
  } catch { /* Tracking still works from the current URL when storage is unavailable. */ }
  const params = new URLSearchParams(location.search);
  if (trackingKeys.some(key => params.has(key))) {
    saved = {};
    for (const key of trackingKeys) {
      const value = params.get(key);
      if (value) saved[key] = value.slice(0, 300);
    }
  }
  try { sessionStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* Storage is optional. */ }
  return { ...saved, source: 'website' };
}

export function withWebsiteAttribution(input: string): string {
  const url = new URL(input);
  for (const [key, value] of Object.entries(getWebsiteAttribution())) url.searchParams.set(key, value);
  return url.toString();
}
