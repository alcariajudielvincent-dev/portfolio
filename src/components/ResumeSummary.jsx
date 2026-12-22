import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Briefcase, Download, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

const LUX_EASE = [0.16, 1, 0.3, 1];

function TimelineMilestone({
  item,
  idx,
  prefersReduced,
  trackRef,
  smoothProgress,
}) {
  const rowRef = useRef(null);
  const nodeRef = useRef(null);
  const thresholdRef = useRef(idx === 0 ? 0.14 : 0.78);
  // Bidirectional scroll reveal with low 8% threshold so tall mobile cards replay smoothly without stalling dim
  const rowInView = useInView(rowRef, { once: false, amount: 0.08 });
  const [isLit, setIsLit] = useState(Boolean(prefersReduced));
  const [pulseCount, setPulseCount] = useState(0);

  const Icon = item.type === 'education' ? GraduationCap : Briefcase;
  // 1st item (CTU AC starting point) -> Right side, 2nd item (MBGSP) -> Left side, alternating automatically
  const isRight = idx % 2 === 0;

  // Measure this node's exact vertical ratio along the scroll spine
  useEffect(() => {
    if (prefersReduced) {
      setIsLit(true);
      return;
    }

    const measure = () => {
      const track = trackRef.current;
      const node = nodeRef.current;
      if (!track || !node) return;
      const tRect = track.getBoundingClientRect();
      const nRect = node.getBoundingClientRect();
      if (tRect.height <= 0) return;
      const nodeCenterY = nRect.top + nRect.height * 0.5;
      const ratio = (nodeCenterY - tRect.top) / tRect.height;
      thresholdRef.current = Math.max(0.02, Math.min(0.98, ratio));

      const current = smoothProgress.get();
      setIsLit(current >= thresholdRef.current - 0.015);
    };

    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [prefersReduced, trackRef, smoothProgress]);

  // Ignite the circular icon node the exact instant the glowing timeline beam reaches it
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReduced) return;
    const reached = latest >= thresholdRef.current - 0.015;
    setIsLit((prev) => {
      if (reached && !prev) {
        setPulseCount((c) => c + 1);
      }
      return reached;
    });
  });

  return (
    <li
      ref={rowRef}
      className="relative grid grid-cols-[44px_1fr] items-center gap-4 md:grid-cols-[1fr_48px_1fr] md:gap-8"
    >
      {/* Desktop Opposite-Side Period & Status */}
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, x: isRight ? -20 : 20 }
        }
        animate={
          rowInView
            ? { opacity: 1, x: 0 }
            : prefersReduced
              ? { opacity: 1, x: 0 }
              : { opacity: 0.15, x: isRight ? -16 : 16 }
        }
        transition={{ duration: 0.72, delay: 0.14, ease: LUX_EASE }}
        className={`hidden md:flex md:flex-col ${
          isRight
            ? 'md:col-start-1 md:row-start-1 md:items-end md:text-right'
            : 'md:col-start-3 md:row-start-1 md:items-start md:text-left'
        }`}
      >
        <p
          className={`font-mono text-[13px] font-semibold tracking-[0.03em] transition-colors duration-300 ${
            isLit ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
          }`}
        >
          {item.period}
        </p>
        <div
          className={`mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors duration-300 ${
            isLit
              ? 'border-[color-mix(in_srgb,var(--signal-accent)_50%,var(--border))] bg-[var(--surface)] text-[var(--text-primary)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
          }`}
        >
          {item.active && (
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]" />
            </span>
          )}
          <span>{item.typeLabel}</span>
        </div>
      </motion.div>

      {/* Center Spine Icon Node — glows vividly once the timeline beam reaches it */}
      <div className="relative z-10 col-start-1 row-start-1 flex items-center justify-center self-start pt-5 md:col-start-2 md:self-center md:pt-0">
        {/* Horizontal connector arm illuminating when node is lit */}
        <motion.span
          aria-hidden="true"
          animate={{
            scaleX: isLit ? 1 : 0.45,
            opacity: isLit ? 1 : 0.28,
          }}
          transition={{ duration: 0.45, ease: LUX_EASE }}
          className={`pointer-events-none hidden h-[1.5px] w-8 bg-gradient-to-r md:absolute md:block ${
            isRight
              ? 'left-full origin-left from-[var(--signal-accent)] to-transparent'
              : 'right-full origin-right from-transparent to-[var(--signal-accent)]'
          }`}
        />

        {/* Expanding Steel Cobalt shockwave ring fired each time the beam ignites this node */}
        {!prefersReduced && pulseCount > 0 && isLit && (
          <motion.span
            key={pulseCount}
            aria-hidden="true"
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 2.15, opacity: 0 }}
            transition={{ duration: 0.9, ease: LUX_EASE }}
            className="pointer-events-none absolute h-11 w-11 rounded-full border-2 border-[var(--signal-accent)]"
          />
        )}

        {/* Ambient steady glow halo while the timeline beam is at/past this node (pure radial gradient, zero GPU blur) */}
        <motion.span
          aria-hidden="true"
          animate={{
            opacity: isLit ? 1 : 0,
            scale: isLit ? 1.32 : 0.7,
          }}
          transition={{ duration: 0.35, ease: LUX_EASE }}
          className="pointer-events-none absolute h-12 w-12 rounded-full"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--signal-accent) 44%, transparent) 0%, color-mix(in srgb, var(--signal-accent) 12%, transparent) 50%, transparent 74%)',
          }}
        />

        <motion.div
          ref={nodeRef}
          data-lit={isLit ? 'true' : 'false'}
          animate={{
            scale: isLit ? 1.08 : 0.94,
          }}
          transition={{ duration: 0.35, ease: LUX_EASE }}
          style={{
            boxShadow: isLit
              ? '0 0 0 6px var(--bg-tint), 0 0 22px 3px color-mix(in srgb, var(--signal-accent) 72%, transparent), inset 0 0 12px color-mix(in srgb, var(--signal-accent) 35%, transparent)'
              : '0 0 0 6px var(--bg-tint)',
          }}
          className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
            isLit
              ? 'border-[color-mix(in_srgb,var(--signal-accent)_88%,#ffffff)] bg-[color-mix(in_srgb,var(--signal-accent)_22%,var(--surface))] text-[#EAF4FF]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
          }`}
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Milestone Card — Right on even index, Left on odd index */}
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 1 }
            : {
                opacity: 0.2,
                y: 12,
              }
        }
        animate={
          rowInView
            ? { opacity: 1, y: 0 }
            : prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 0.25, y: 12 }
        }
        transition={{ duration: 0.38, ease: LUX_EASE }}
        style={{ boxShadow: 'var(--shadow-card)' }}
        className={`group relative col-start-2 row-start-1 overflow-hidden rounded-2xl border bg-[var(--surface)] p-5 transition-colors duration-250 sm:p-6 md:transition-transform md:hover:-translate-y-1 lg:p-7 ${
          isLit
            ? 'border-[color-mix(in_srgb,var(--signal-accent)_48%,var(--border))]'
            : 'border-[var(--border)]'
        } ${
          isRight
            ? 'md:col-start-3 md:row-start-1'
            : 'md:col-start-1 md:row-start-1'
        }`}
      >
        {/* Subtle Steel Cobalt top gleam — softly lit once beam reaches card */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--signal-accent)]/75 to-transparent transition-opacity duration-500 ${
            isLit ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        />

        {/* Mobile Period & Type Header */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 md:hidden">
          <span className="font-mono text-[11px] font-semibold text-[var(--signal-accent)]">
            {item.period}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--text-secondary)]">
            {item.active && (
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]"
                aria-hidden="true"
              />
            )}
            {item.typeLabel}
          </span>
        </div>

        {/* Role & Short Org Tag */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.2rem]">
            {item.role}
          </h3>
          <span className="font-mono text-[11px] font-semibold text-[var(--signal-accent)]">
            {item.shortOrg}
          </span>
        </div>

        <p className="mt-1 text-sm font-medium text-[var(--text-primary)]/90">
          {item.organization}
        </p>

        <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
          <MapPin
            className="h-3.5 w-3.5 shrink-0 text-[var(--signal-accent)]"
            aria-hidden="true"
          />
          <span>{item.meta}</span>
        </p>

        <p className="mt-3.5 text-sm leading-[1.7] text-[var(--text-secondary)]">
          {item.summary}
        </p>

        {/* Micro-staggered Tech / Hardware Tags */}
        {item.tags?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag, tIdx) => (
              <motion.span
                key={tag}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={rowInView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: 0.4,
                  delay: 0.28 + tIdx * 0.045,
                  ease: LUX_EASE,
                }}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--text-secondary)] transition-colors duration-200 group-hover:border-[color-mix(in_srgb,var(--signal-accent)_32%,var(--border))]"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        )}
      </motion.div>
    </li>
  );
}

export default function ResumeSummary() {
  const prefersReduced = useReducedMotion();
  const headerRef = useRef(null);
  const timelineRef = useRef(null);
  const trackRef = useRef(null);
  const headerInView = useInView(headerRef, { once: false, amount: 0.12 });
  const items = profile.timeline || [];

  // Live scroll-driven spine progress + silky spring tracking
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    restDelta: 0.001,
  });

  const tipTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const tipOpacity = useTransform(
    smoothProgress,
    [0, 0.04, 0.96, 1],
    [0, 1, 1, 0.85]
  );

  return (
    <section
      id="resume"
      className="bg-studio-tint border-t border-[var(--border)] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Section Header */}
        <div ref={headerRef} className="mx-auto max-w-xl text-center">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, ease: LUX_EASE }}
            className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
              aria-hidden="true"
            />
            <span>Timeline</span>
          </motion.div>

          <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            <span className="block overflow-hidden pb-0.5">
              <motion.span
                className="block"
                initial={
                  prefersReduced
                    ? { y: 0, opacity: 1 }
                    : { y: '105%', opacity: 0.001 }
                }
                animate={
                  headerInView
                    ? { y: '0%', opacity: 1 }
                    : prefersReduced
                      ? { y: 0, opacity: 1 }
                      : { y: '28%', opacity: 0.28 }
                }
                transition={{ duration: 0.62, delay: headerInView ? 0.06 : 0, ease: LUX_EASE }}
              >
                Experience
              </motion.span>
            </span>
          </h2>

          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, delay: 0.16, ease: LUX_EASE }}
            className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
          >
            Academic milestones and hands-on engineering experience.
          </motion.p>
        </div>

        {/* Generous Scroll-Animated Alternating Timeline */}
        <div
          ref={timelineRef}
          className="relative mx-auto mt-14 max-w-5xl sm:mt-16"
        >
          {/* Base Subtle Track Spine — left on mobile, dead-center on md+ */}
          <div
            ref={trackRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-[22px] top-10 w-[2px] -translate-x-1/2 rounded-full bg-[var(--border)]/80 md:left-1/2"
          >
            {/* Scroll-linked Glowing Steel Cobalt Progress Beam */}
            <motion.div
              style={{
                scaleY: prefersReduced ? 1 : smoothProgress,
                boxShadow:
                  '0 0 12px color-mix(in srgb, var(--signal-accent) 65%, transparent)',
              }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[var(--signal-accent)] via-[var(--signal-accent)] to-[color-mix(in_srgb,var(--signal-accent)_75%,#ffffff)]"
            />

            {/* Luminous Traveling Signal Orb Riding the Tip of the Scroll Beam */}
            {!prefersReduced && (
              <motion.span
                style={{
                  top: tipTop,
                  opacity: tipOpacity,
                  boxShadow:
                    '0 0 14px 3px color-mix(in srgb, var(--signal-accent) 85%, transparent)',
                }}
                className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCEEFF]"
              />
            )}
          </div>

          <ol className="space-y-12 sm:space-y-16 lg:space-y-20">
            {items.map((item, idx) => (
              <TimelineMilestone
                key={item.id}
                item={item}
                idx={idx}
                prefersReduced={prefersReduced}
                trackRef={trackRef}
                smoothProgress={smoothProgress}
              />
            ))}
          </ol>
        </div>

        {/* Conditional Centered Download CV Link (shown only when showResumeButton is true) */}
        {profile.showResumeButton && profile.resumeUrl && (
          <div className="mt-14 flex justify-center">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4 text-[var(--accent)]" />
              <span>Download CV PDF</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
