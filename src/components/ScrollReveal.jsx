import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const STUDIO_EASE = [0.22, 1, 0.36, 1];

// Module-level passive scroll-direction tracker (0 React re-renders during scroll)
let globalScrollDir = 'down';
let lastGlobalScrollY = 0;
let scrollListenerAttached = false;

function ensureScrollTracker() {
  if (scrollListenerAttached || typeof window === 'undefined') return;
  scrollListenerAttached = true;
  lastGlobalScrollY = window.scrollY || 0;
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY || 0;
      if (Math.abs(y - lastGlobalScrollY) >= 2) {
        globalScrollDir = y > lastGlobalScrollY ? 'down' : 'up';
        lastGlobalScrollY = y;
      }
    },
    { passive: true }
  );
}

/**
 * Asymmetric-Hysteresis Bi-Directional Viewport Hook
 * --------------------------------------------------
 * - Enters (`visible = true`) as soon as the element crosses inside the viewport.
 * - ONLY resets (`visible = false`) after the element has completely exited the
 *   viewport with a 28px buffer (`rootMargin: '28px 0px 28px 0px'`).
 *
 * This completely eliminates IntersectionObserver oscillation / flickering and
 * mobile URL-bar jitter while keeping crisp bi-directional replays scrolling up & down!
 */
function useBiDirectionalView(ref, isMobile) {
  const [visible, setVisible] = useState(false);
  const [fromTop, setFromTop] = useState(false);

  useEffect(() => {
    ensureScrollTracker();
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // Check immediately if already inside viewport on mount
    const initRect = el.getBoundingClientRect();
    if (initRect.top < window.innerHeight * 0.98 && initRect.bottom > window.innerHeight * 0.02) {
      setVisible(true);
    }

    const enterMargin = isMobile ? '-2% 0px -2% 0px' : '-5% 0px -5% 0px';

    const enterObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
        }
      },
      { rootMargin: enterMargin, threshold: 0 }
    );

    const exitObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting) {
          const rect = entry.boundingClientRect;
          if (rect.bottom <= 0) {
            setFromTop(true);
          } else if (rect.top >= window.innerHeight) {
            setFromTop(false);
          } else {
            setFromTop(globalScrollDir === 'up');
          }
          setVisible(false);
        }
      },
      { rootMargin: '28px 0px 28px 0px', threshold: 0 }
    );

    enterObserver.observe(el);
    exitObserver.observe(el);

    return () => {
      enterObserver.disconnect();
      exitObserver.disconnect();
    };
  }, [ref, isMobile]);

  return { visible, fromTop };
}

/**
 * Studio-Grade Bi-Directional ScrollReveal Primitive (60fps GPU-Only)
 * -------------------------------------------------------------------
 * Strictly GPU-only (`transform` + `opacity` — zero layout/width/height shifts).
 * `up` / `left` / `right` keep `scale: 1` locked so card dimensions never change;
 * `scale` applies subtle GPU elevation only when explicitly requested.
 */
export default function ScrollReveal({
  children,
  className = '',
  style,
  variant = 'up',
  distance = 28,
  delay = 0,
  duration,
  keepOpaque = false,
  as = 'div',
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return !window.matchMedia('(min-width: 768px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsMobile(!mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const { visible, fromTop } = useBiDirectionalView(ref, isMobile);

  if (prefersReduced) {
    const StaticTag = as;
    return (
      <StaticTag ref={ref} className={className} style={style}>
        {children}
      </StaticTag>
    );
  }

  const travel = isMobile ? Math.min(18, Math.round(distance * 0.65)) : distance;
  const effectiveVariant =
    isMobile && (variant === 'left' || variant === 'right') ? 'up' : variant;
  const dirSign = fromTop ? -1 : 1;

  const hiddenState = {
    opacity: keepOpaque ? 0.92 : 0,
    x:
      effectiveVariant === 'left'
        ? -travel
        : effectiveVariant === 'right'
          ? travel
          : 0,
    y:
      effectiveVariant === 'left' || effectiveVariant === 'right'
        ? Math.round(travel * 0.22) * dirSign
        : travel * dirSign,
    ...(effectiveVariant === 'scale' && !keepOpaque
      ? { scale: isMobile ? 0.97 : 0.955 }
      : {}),
  };

  const visibleState = {
    opacity: 1,
    x: 0,
    y: 0,
    ...(effectiveVariant === 'scale' && !keepOpaque ? { scale: 1 } : {}),
  };

  const enterDuration = duration ?? (isMobile ? 0.44 : 0.62);
  const enterDelay = isMobile ? Math.min(delay * 0.65, 0.18) : delay;

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      initial={hiddenState}
      animate={visible ? visibleState : hiddenState}
      transition={
        visible
          ? { duration: enterDuration, delay: enterDelay, ease: STUDIO_EASE }
          : { duration: 0.16, delay: 0, ease: 'easeOut' }
      }
      style={style}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Editorial Masked Line Reveal for section headlines
 * Each line glides cleanly out of an `overflow-hidden` baseline mask (replays scrolling up & down).
 */
export function MaskLineReveal({
  lines = [],
  className = '',
  lineClassName = '',
  baseDelay = 0.04,
  stagger = 0.085,
  as = 'h2',
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsMobile(!mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const { visible, fromTop } = useBiDirectionalView(ref, isMobile);

  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag ref={ref} className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className={`block pb-[0.04em] ${lineClassName}`}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  const hiddenY = fromTop ? '-105%' : '105%';

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={{ y: hiddenY, opacity: 0 }}
            animate={visible ? { y: '0%', opacity: 1 } : { y: hiddenY, opacity: 0 }}
            transition={
              visible
                ? {
                    duration: 0.66,
                    delay: baseDelay + idx * stagger,
                    ease: STUDIO_EASE,
                  }
                : { duration: 0.16, delay: 0, ease: 'easeOut' }
            }
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
