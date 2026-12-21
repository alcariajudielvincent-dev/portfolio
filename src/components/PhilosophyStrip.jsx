import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const LUX_EASE = [0.16, 1, 0.3, 1];

/**
 * Custom crisp SVG faithfully modeled after the user's Brain-Pawn emblem (THINK — Chess)
 */
function ThinkPawnIcon({ active }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 transition-transform duration-300 sm:h-11 sm:w-11"
      style={{ transform: active ? 'scale(1.06)' : 'scale(1)' }}
    >
      {/* Brain Head — Left Hemisphere */}
      <path
        d="M30.5 11.2C26.2 11.2 22.8 13.7 21.8 17.1C19.6 18.2 18.2 20.5 18.5 23.1C18.8 25.6 20.6 27.6 23 28.4C24.3 30.2 26.8 31.3 30.5 31.3V11.2Z"
        fill="currentColor"
      />
      {/* Brain Head — Right Hemisphere */}
      <path
        d="M33.5 11.2C37.8 11.2 41.2 13.7 42.2 17.1C44.4 18.2 45.8 20.5 45.5 23.1C45.2 25.6 43.4 27.6 41 28.4C39.7 30.2 37.2 31.3 33.5 31.3V11.2Z"
        fill="currentColor"
      />
      {/* Brain Sulci (neural fold lines cut out cleanly in surface/signal color) */}
      <path
        d="M27.6 15.8C25.9 15.6 24.6 16.5 24.4 17.8M27.8 21.2C25.3 20.8 23.6 21.7 22.5 23.2M27.6 26.4C25.8 26.1 24.6 26.8 24.2 28"
        stroke="var(--surface)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M36.4 15.8C38.1 15.6 39.4 16.5 39.6 17.8M36.2 21.2C38.7 20.8 40.4 21.7 41.5 23.2M36.4 26.4C38.2 26.1 39.4 26.8 39.8 28"
        stroke="var(--surface)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Chess Pawn Collar */}
      <rect x="21.5" y="33.2" width="21" height="3.2" rx="1.6" fill="currentColor" />

      {/* Chess Pawn Stem */}
      <path
        d="M26.2 36.4H37.8C37.8 41.8 40.4 45.6 43.4 48.2H20.6C23.6 45.6 26.2 41.8 26.2 36.4Z"
        fill="currentColor"
      />

      {/* Chess Pawn Stepped Base */}
      <rect x="18.2" y="48.2" width="27.6" height="3.4" rx="1.6" fill="currentColor" />
      <rect x="15.2" y="52.6" width="33.6" height="4.2" rx="1.8" fill="currentColor" />
    </svg>
  );
}

/**
 * Custom crisp Isometric 3x3 Rubik's Cube SVG (SOLVE — Cubing)
 * Center front facet illuminates Steel Cobalt on hover, echoing the DIEL.DEV 3x3 cube logo.
 */
function SolveCubeIcon({ active }) {
  // Helper to build a single isometric diamond tile on top, left, or right face
  const ox = 32;
  const oy = 32;
  const ux = 7.4;
  const uy = 4.25;
  const vh = 8.4;
  const pad = 0.1;

  const isoPt = (a, b, c) => {
    // a: right-down axis (0..3), b: left-down axis (0..3), c: up axis (0..3)
    const x = ox + (a - b) * ux;
    const y = oy + (a + b) * uy - c * vh;
    return [x, y];
  };

  const polyStr = (pts) =>
    pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

  const topTiles = [];
  const leftTiles = [];
  const rightTiles = [];

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      // Top face (c = 3, a = i..i+1, b = j..j+1)
      topTiles.push({
        key: `t-${i}-${j}`,
        pts: polyStr([
          isoPt(i + pad, j + pad, 3),
          isoPt(i + 1 - pad, j + pad, 3),
          isoPt(i + 1 - pad, j + 1 - pad, 3),
          isoPt(i + pad, j + 1 - pad, 3),
        ]),
        isCenter: i === 1 && j === 1,
      });

      // Left face (b = 3, a = i..i+1, c = j..j+1)
      leftTiles.push({
        key: `l-${i}-${j}`,
        pts: polyStr([
          isoPt(i + pad, 3, j + pad),
          isoPt(i + 1 - pad, 3, j + pad),
          isoPt(i + 1 - pad, 3, j + 1 - pad),
          isoPt(i + pad, 3, j + 1 - pad),
        ]),
        isCenter: i === 1 && j === 1,
      });

      // Right face (a = 3, b = i..i+1, c = j..j+1)
      rightTiles.push({
        key: `r-${i}-${j}`,
        pts: polyStr([
          isoPt(3, i + pad, j + pad),
          isoPt(3, i + 1 - pad, j + pad),
          isoPt(3, i + 1 - pad, j + 1 - pad),
          isoPt(3, i + pad, j + 1 - pad),
        ]),
        isCenter: i === 1 && j === 1,
      });
    }
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 transition-transform duration-300 sm:h-11 sm:w-11"
      style={{
        transform: active ? 'scale(1.06) rotate(-4deg)' : 'scale(1) rotate(0deg)',
      }}
    >
      <g>
        {topTiles.map((t) => (
          <polygon
            key={t.key}
            points={t.pts}
            fill={active && t.isCenter ? 'var(--signal-accent)' : 'currentColor'}
            fillOpacity={active && t.isCenter ? 1 : 0.96}
          />
        ))}
        {leftTiles.map((t) => (
          <polygon
            key={t.key}
            points={t.pts}
            fill={t.isCenter ? 'var(--signal-accent)' : 'currentColor'}
            fillOpacity={t.isCenter ? (active ? 1 : 0.85) : 0.82}
          />
        ))}
        {rightTiles.map((t) => (
          <polygon
            key={t.key}
            points={t.pts}
            fill="currentColor"
            fillOpacity="0.64"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Custom bold rounded </> Code Emblem SVG (BUILD — Coding)
 */
function BuildCodeIcon({ active }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-9 w-9 transition-transform duration-300 sm:h-11 sm:w-11"
      style={{ transform: active ? 'scale(1.06)' : 'scale(1)' }}
    >
      <path
        d="M22.5 20.5L11.5 32L22.5 43.5"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M41.5 20.5L52.5 32L41.5 43.5"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 16.5L28.5 47.5"
        stroke={active ? 'var(--signal-accent)' : 'currentColor'}
        strokeWidth="4.6"
        strokeLinecap="round"
        className="transition-colors duration-200"
      />
    </svg>
  );
}

const PILLARS = [
  {
    id: 'think',
    word: 'THINK',
    hobby: 'Chess · Strategy',
    description:
      'Chess — thinking moves ahead, weighing trade-offs, and planning clean architecture before writing a single line.',
    Icon: ThinkPawnIcon,
  },
  {
    id: 'solve',
    word: 'SOLVE',
    hobby: 'Cubing · Algorithms',
    description:
      "Rubik's Cube — breaking complex problems into repeatable patterns, structured algorithms, and fast execution.",
    Icon: SolveCubeIcon,
  },
  {
    id: 'build',
    word: 'BUILD',
    hobby: 'Coding · Engineering',
    description:
      'Coding — turning strategy and logic into reliable enterprise workflows and polished, interactive web apps.',
    Icon: BuildCodeIcon,
  },
];

export default function PhilosophyStrip() {
  const prefersReduced = useReducedMotion();
  const stripRef = useRef(null);
  const inView = useInView(stripRef, { once: true, amount: 'some' });
  const [hoveredId, setHoveredId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);

  const activeId = hoveredId || pinnedId;
  const activePillar = PILLARS.find((p) => p.id === activeId) || null;

  return (
    <section
      ref={stripRef}
      aria-label="Personal Philosophy — Think, Solve, Build"
      style={{ overflowAnchor: 'none' }}
      className="relative overflow-x-clip border-t border-[var(--border)]/70 bg-[var(--bg-clean)] py-12 sm:py-14"
    >
      {/* Subtle centered Steel Cobalt ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 70% at 50% 48%, color-mix(in srgb, var(--signal-accent) 7%, transparent) 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Eyebrow */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={
            inView
              ? { opacity: 1, y: 0 }
              : prefersReduced
                ? { opacity: 1, y: 0 }
                : { opacity: 0.25, y: 8 }
          }
          transition={{ duration: 0.5, ease: LUX_EASE }}
          className="mb-7 flex flex-col items-center text-center sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
              aria-hidden="true"
            />
            <span>Mindset &amp; Craft</span>
          </div>
        </motion.div>

        {/* Horizontal 3-Node Connected Pipeline */}
        <div
          className="mx-auto grid max-w-3xl grid-cols-[1fr_minmax(28px,1fr)_1fr_minmax(28px,1fr)_1fr] items-start"
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setHoveredId(null);
          }}
        >
          {PILLARS.map((pillar, index) => {
            const isActive = activeId === pillar.id;
            const isPinned = pinnedId === pillar.id;
            const isDimmed = activeId !== null && !isActive;
            const Icon = pillar.Icon;
            const stepDelay = prefersReduced ? 0 : index * 0.14;

            return (
              <div key={pillar.id} className="contents">
                {/* Scroll-Entrance Wrapper separated from interactive button so taps respond in 0ms */}
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 14, scale: 0.95 }
                  }
                  animate={
                    inView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : prefersReduced
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0.25, y: 10, scale: 0.96 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: stepDelay,
                    ease: LUX_EASE,
                  }}
                  className="flex justify-center"
                >
                  <button
                    type="button"
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setHoveredId(pillar.id);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') {
                        setHoveredId((prev) => (prev === pillar.id ? null : prev));
                      }
                    }}
                    onFocus={(e) => {
                      if (e.currentTarget.matches(':focus-visible')) {
                        setHoveredId(pillar.id);
                      }
                    }}
                    onBlur={() => {
                      setHoveredId((prev) => (prev === pillar.id ? null : prev));
                    }}
                    onClick={() =>
                      setPinnedId((prev) => (prev === pillar.id ? null : pillar.id))
                    }
                    aria-pressed={isPinned}
                    style={{ opacity: isDimmed ? 0.58 : 1 }}
                    className="group flex touch-manipulation flex-col items-center text-center transition-opacity duration-150 focus:outline-none active:scale-[0.96]"
                  >
                    {/* Circular Emblem Ring (GPU-only opacity + transform highlight — zero border-width/shadow reflow) */}
                    <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-[var(--text-primary)]/80 bg-[var(--surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-transform duration-150 sm:h-[84px] sm:w-[84px] sm:group-hover:-translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-[var(--signal-accent)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--bg-clean)]">
                      {/* Pre-rendered Steel Cobalt active aura toggled purely via GPU opacity */}
                      <span
                        aria-hidden="true"
                        style={{
                          opacity: isActive ? 1 : 0,
                          boxShadow:
                            'inset 0 0 0 2px var(--signal-accent), 0 0 24px -4px color-mix(in srgb, var(--signal-accent) 55%, transparent)',
                        }}
                        className="pointer-events-none absolute -inset-[2px] rounded-full transition-opacity duration-150"
                      />
                      <Icon active={isActive} />
                    </div>

                    {/* Bold Spaced Wordmark (THINK / SOLVE / BUILD) */}
                    <span
                      className={`mt-3 font-display text-xs font-extrabold tracking-[0.24em] transition-colors duration-150 sm:mt-3.5 sm:text-sm sm:tracking-[0.3em] ${
                        isActive
                          ? 'text-[var(--signal-accent)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {pillar.word}
                    </span>

                    {/* Subtle Hobby Tag */}
                    <span className="mt-1 font-mono text-[10px] tracking-[0.03em] text-[var(--text-muted)] sm:text-[11px]">
                      {pillar.hobby}
                    </span>
                  </button>
                </motion.div>

                {/* Connecting Signal Conduit between Nodes */}
                {index < PILLARS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="relative mt-[33px] flex items-center px-1 sm:mt-[41px] sm:px-3"
                  >
                    {/* Base hairline track */}
                    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
                      {/* Scroll-animated Steel Cobalt signal trace */}
                      <motion.div
                        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={
                          inView
                            ? { scaleX: 1 }
                            : prefersReduced
                              ? { scaleX: 1 }
                              : { scaleX: 0 }
                        }
                        transition={{
                          duration: 0.65,
                          delay: prefersReduced ? 0 : 0.14 + index * 0.2,
                          ease: LUX_EASE,
                        }}
                        style={{
                          transformOrigin: 'left center',
                          background:
                            'linear-gradient(90deg, color-mix(in srgb, var(--signal-accent) 45%, var(--border)) 0%, var(--signal-accent) 55%, color-mix(in srgb, var(--signal-accent) 45%, var(--border)) 100%)',
                        }}
                        className="absolute inset-0"
                      />
                    </div>

                    {/* Center junction dot */}
                    <motion.span
                      initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      animate={
                        inView
                          ? { scale: 1, opacity: 1 }
                          : prefersReduced
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0, opacity: 0 }
                      }
                      transition={{
                        duration: 0.35,
                        delay: prefersReduced ? 0 : 0.36 + index * 0.2,
                        ease: LUX_EASE,
                      }}
                      className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-[var(--bg-clean)] bg-[var(--signal-accent)]"
                      style={{
                        boxShadow:
                          '0 0 10px color-mix(in srgb, var(--signal-accent) 75%, transparent)',
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Hard-Locked Fixed-Height Interactive Philosophy Readout (0px vertical shift at 360px-4K) */}
        <div className="relative mx-auto mt-6 h-[84px] max-w-xl overflow-hidden text-center sm:mt-7 sm:h-[56px]">
          <motion.p
            key={activePillar ? activePillar.id : 'default'}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center justify-center px-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
          >
            <span>
              {activePillar ? (
                activePillar.description
              ) : (
                <>
                  Strategy on the board <span className="mx-1.5 text-[var(--signal-accent)]">·</span>{' '}
                  Patterns in the cube <span className="mx-1.5 text-[var(--signal-accent)]">·</span>{' '}
                  Precision in the code
                </>
              )}
            </span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
