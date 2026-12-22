import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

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
 * Studio-Grade Bi-Directional ScrollReveal Primitive (60fps GPU-Only)
 * -------------------------------------------------------------------
 * Triggers crisp, unmistakably visible staggered entrances the exact moment an
 * element enters the visible viewport — and cleanly replays from the opposite
 * direction when scrolling back UP or back DOWN!
 *
 * Strictly GPU-only (`transform` + `opacity` — zero blur/layout reflows).
 * Uses `amount: 'some'` so tall mobile elements NEVER get stuck dimmed/invisible.
 */
export default function ScrollReveal({
  children,
  className = '',
  style,
  variant = 'up',
  distance = 30,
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
  // Track whether the element is entering from above (scrolling UP) or below (scrolling DOWN)
  const [fromTop, setFromTop] = useState(false);

  useEffect(() => {
    ensureScrollTracker();
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsMobile(!mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const inView = useInView(ref, {
    once: false,
    amount: 'some',
    margin: isMobile ? '-3% 0px -3% 0px' : '-7% 0px -7% 0px',
  });

  useEffect(() => {
    if (!inView && ref.current && typeof window !== 'undefined') {
      const rect = ref.current.getBoundingClientRect();
      // If element exited above the viewport, next entry will be scrolling UP (glide down from top)
      // If element exited below the viewport, next entry will be scrolling DOWN (glide up from bottom)
      if (rect.bottom <= window.innerHeight * 0.45) {
        setFromTop(true);
      } else if (rect.top >= window.innerHeight * 0.55) {
        setFromTop(false);
      } else {
        setFromTop(globalScrollDir === 'up');
      }
    }
  }, [inView]);

  if (prefersReduced) {
    const StaticTag = as;
    return (
      <StaticTag ref={ref} className={className} style={style}>
        {children}
      </StaticTag>
    );
  }

  const travel = isMobile ? Math.min(20, Math.round(distance * 0.68)) : distance;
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
        ? Math.round(travel * 0.25) * dirSign
        : travel * dirSign,
    scale: keepOpaque
      ? 1
      : effectiveVariant === 'scale'
        ? isMobile
          ? 0.95
          : 0.93
        : isMobile
          ? 0.985
          : 0.975,
  };

  const visibleState = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  const enterDuration = duration ?? (isMobile ? 0.46 : 0.64);
  const enterDelay = isMobile ? Math.min(delay * 0.65, 0.2) : delay;

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      initial={hiddenState}
      animate={inView ? visibleState : hiddenState}
      transition={
        inView
          ? { duration: enterDuration, delay: enterDelay, ease: STUDIO_EASE }
          : { duration: 0.22, delay: 0, ease: 'easeOut' }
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
  const [fromTop, setFromTop] = useState(false);

  useEffect(() => {
    ensureScrollTracker();
  }, []);

  const inView = useInView(ref, {
    once: false,
    amount: 'some',
    margin: '-6% 0px -6% 0px',
  });

  useEffect(() => {
    if (!inView && ref.current && typeof window !== 'undefined') {
      const rect = ref.current.getBoundingClientRect();
      setFromTop(rect.bottom <= window.innerHeight * 0.45);
    }
  }, [inView]);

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
            animate={inView ? { y: '0%', opacity: 1 } : { y: hiddenY, opacity: 0 }}
            transition={
              inView
                ? {
                    duration: 0.68,
                    delay: baseDelay + idx * stagger,
                    ease: STUDIO_EASE,
                  }
                : { duration: 0.2, delay: 0, ease: 'easeOut' }
            }
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
