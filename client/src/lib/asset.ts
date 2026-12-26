/**
 * Resolves a /public file path. In the normal Vite build this returns the path unchanged.
 * The single-file build (npm run build:single) embeds every image and sets window.__ASSETS,
 * so the standalone HTML works offline without the /public folder.
 */
export function asset<T extends string | undefined>(path: T): T {
  if (!path) return path;
  const map = (window as unknown as { __ASSETS?: Record<string, string> }).__ASSETS;
  return ((map && map[path]) || path) as T;
}
