/** Resolves root-relative public asset paths against Vite's configured BASE_URL. */
export function assetUrl(path) {
  if (!path || !path.startsWith('/')) return path;
  return `${import.meta.env.BASE_URL}${path.slice(1)}`;
}
