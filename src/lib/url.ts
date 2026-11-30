// Builds a URL under the site's base path (/CV on GitHub Pages), so files in
// public/ resolve both locally and in production.
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
