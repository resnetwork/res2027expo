// UTM tags of the landing page, kept for the browser tab session so they still
// reach the participation form after in-site navigation (hash/query changes).
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];
const STORAGE_KEY = 'res_utm';

export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
    }
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    }
  } catch {
    // storage disabled — UTM simply not sent
  }
}

export function getUtm() {
  captureUtm();
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || '{}');
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}
