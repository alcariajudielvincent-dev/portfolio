import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        boxShadow:
          '0 0 10px color-mix(in srgb, var(--signal-accent) 70%, transparent)',
      }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[var(--signal-accent)]/75 via-[var(--signal-accent)] to-[#A9D4FF]"
    />
  );
}
