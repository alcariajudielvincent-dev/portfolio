import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { smoothScrollTo } from '../utils/smoothScroll';

const RING_R = 19;
const RING_C = 2 * Math.PI * RING_R;

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => smoothScrollTo(0)}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.88 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          style={{
            bottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
            boxShadow: 'var(--shadow-card-hover)',
          }}
          className="group fixed right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)]/92 text-[var(--text-primary)] backdrop-blur-md transition-colors hover:text-[var(--signal-accent)]"
        >
          {/* Live Circular Scroll Progress Ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="22"
              cy="22"
              r={RING_R}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="22"
              cy="22"
              r={RING_R}
              fill="none"
              stroke="var(--signal-accent)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              style={{ pathLength }}
            />
          </svg>
          <ArrowUp className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
