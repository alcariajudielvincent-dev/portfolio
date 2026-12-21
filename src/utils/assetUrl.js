/**
 * Safely resolves local `public/` asset paths against Vite's `BASE_URL`
 * so images work identically on `localhost:5174`, GitHub Pages subpaths
 * (`/portfolio/`), and root custom domains (`diel.is-a.dev`) without double slashes.
 */
export function resolveAssetUrl(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return '';
  if (/^(https?:|data:|blob:|mailto:)/i.test(rawPath)) return rawPath;

  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = rawPath.replace(/^(?:\.\/|\/)+/, '');

  return `${normalizedBase}${cleanPath}`;
}

/**
 * Shared iOS-safe body scroll lock that preserves exact scroll position
 * and prevents Safari rubber-band scroll bleed behind open modals/drawers.
 */
let lockCount = 0;
let savedScrollY = 0;

export function lockBodyScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  if (lockCount === 0) {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    const body = document.body;
    body.style.position = 'fixed';
    body.style.top = `-${savedScrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      const body = document.body;
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      body.style.overflow = '';
      window.scrollTo({ top: savedScrollY, behavior: 'auto' });
    }
  };
}
