/**
 * Luxury Eased Smooth Scroll Utility
 * ----------------------------------
 * Replaces abrupt native browser smooth-scroll with adaptive quintic
 * ease-in-out motion (520ms–920ms based on distance). Immediately yields
 * to the user on any manual wheel, touch, or keyboard scroll input.
 */

let activeRaf = null;
let cancelListeners = null;

function stopActiveScroll() {
  if (activeRaf !== null) {
    window.cancelAnimationFrame(activeRaf);
    activeRaf = null;
  }
  if (cancelListeners) {
    cancelListeners();
    cancelListeners = null;
  }
}

// Quintic ease-in-out: silky acceleration into long, effortless deceleration
function easeInOutQuint(t) {
  return t < 0.5
    ? 16 * t * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

export function smoothScrollTo(targetY, options = {}) {
  if (typeof window === 'undefined') return;

  stopActiveScroll();

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const destination = Math.max(0, Math.min(maxScroll, Math.round(targetY)));
  const startY = window.scrollY;
  const distance = destination - startY;

  if (Math.abs(distance) < 2) return;

  const prefersReduced =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    window.scrollTo(0, destination);
    return;
  }

  // Adaptive duration: snappy for neighboring sections, cinematic for long jumps
  const duration =
    options.duration ??
    Math.round(Math.min(920, Math.max(520, 440 + Math.abs(distance) * 0.16)));

  const startTime = performance.now();

  const onUserInterrupt = () => stopActiveScroll();
  const onKeyInterrupt = (e) => {
    if (
      ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(
        e.key
      )
    ) {
      stopActiveScroll();
    }
  };

  window.addEventListener('wheel', onUserInterrupt, { passive: true });
  window.addEventListener('touchstart', onUserInterrupt, { passive: true });
  window.addEventListener('keydown', onKeyInterrupt, { passive: true });

  cancelListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchstart', onUserInterrupt);
    window.removeEventListener('keydown', onKeyInterrupt);
  };

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutQuint(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      activeRaf = window.requestAnimationFrame(step);
    } else {
      window.scrollTo(0, destination);
      stopActiveScroll();
    }
  };

  activeRaf = window.requestAnimationFrame(step);
}

export function smoothScrollToId(id, offset = 76) {
  if (typeof window === 'undefined') return;
  if (id === 'top') {
    smoothScrollTo(0);
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
  smoothScrollTo(targetY);
}
