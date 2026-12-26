/**
 * Resolves public asset paths cleanly across local dev, root hosting (Vercel/Netlify),
 * and subpath hosting (GitHub Pages via Vite's BASE_URL).
 */
export function resolveAsset(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
