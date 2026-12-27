/**
 * Prefix an internal path with Astro's configured `BASE_URL` so links and
 * static assets work identically on user sites (`/`) and project repos
 * (`/<repo-name>/`).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/';
  if (/^(https?:|mailto:|tel:|#)/.test(path)) {
    return path;
  }
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Determine whether `targetPath` matches `currentPath` (normalizing base URL
 * and trailing slashes).
 */
export function isActivePath(currentPath: string, targetPath: string): boolean {
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
  const strip = (value: string) => {
    let cleaned = value;
    if (base && cleaned.startsWith(base)) {
      cleaned = cleaned.slice(base.length);
    }
    cleaned = cleaned.replace(/\/+$/, '');
    return cleaned === '' ? '/' : cleaned;
  };

  const current = strip(currentPath);
  const target = strip(targetPath);

  if (target === '/') {
    return current === '/';
  }
  return current === target || current.startsWith(`${target}/`);
}
