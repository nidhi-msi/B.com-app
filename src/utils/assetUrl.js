/**
 * Resolve a public-folder path (e.g. "/downloads/bcomaps/pyq/paper.pdf") against
 * Vite's base URL so it keeps working when the app is hosted in a sub-folder,
 * such as a GitHub Pages project site (https://<user>.github.io/<repo>/).
 *
 * Absolute URLs (https://...) and data/mailto/hash links are returned unchanged.
 */
export function assetUrl(path = '') {
  if (!path) return path;
  const value = String(path);
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(value) || /^(?:data|mailto|tel|blob):/i.test(value) || value.startsWith('#')) {
    return value;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${value.replace(/^\/+/, '')}`;
}

export default assetUrl;
