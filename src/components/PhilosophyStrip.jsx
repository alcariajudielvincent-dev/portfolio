import { Fragment, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';

const LUX_EASE = [0.22, 1, 0.36, 1];
const SPRING_NODE = { type: 'spring', stiffness: 420, damping: 28, mass: 0.7 };

/**
 * Custom crisp SVG faithfully modeled after the Brain-Pawn emblem (THINK — Chess)
 * Neural sulci glow Steel Cobalt and the pawn lifts subtly when active.
 */
function ThinkPawnIcon({ active }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 transition-transform duration-300 ease-out sm:h-11 sm:w-11"
      style={{
        transform: active ? 'scale(1.08) translateY(-1px)' : 'scale(1) translateY(0)',
      }}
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
      {/* Brain Sulci — illuminate Steel Cobalt when THINK is active */}
      <path
        d="M27.6 15.8C25.9 15.6 24.6 16.5 24.4 17.8M27.8 21.2C25.3 20.8 23.6 21.7 22.5 23.2M27.6 26.4C25.8 26.1 24.6 26.8 24.2 28"
        stroke={active ? 'var(--signal-accent)' : 'var(--surface)'}
        strokeWidth="2"
        strokeLinecap="round"
        className="transition-colors duration-200"
      />
      <path
        d="M36.4 15.8C38.1 15.6 39.4 16.5 39.6 17.8M36.2 21.2C38.7 20.8 40.4 21.7 41.5 23.2M36.4 26.4C38.2 26.1 39.4 26.8 39.8 28"
        stroke={active ? 'var(--signal-accent)' : 'var(--surface)'}
        strokeWidth="2"
        strokeLinecap="round"
        className="transition-colors duration-200"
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
 * Performs a tactile quarter-tilt and ignites both top & front center cubies in Steel Cobalt.
 */
function SolveCubeIcon({ active }) {
  const ox = 32;
  const oy = 32;
  const ux = 7.4;
  const uy = 4.25;
  const vh = 8.4;
  const pad = 0.1;

  const isoPt = (a, b, c) => {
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
      className="h-8 w-8 transition-transform duration-300 ease-out sm:h-11 sm:w-11"
      style={{
        transform: active ? 'scale(1.08) rotate(-8deg)' : 'scale(1) rotate(0deg)',
      }}
    >
      <g>
        {topTiles.map((t) => (
          <polygon
            key={t.key}
            points={t.pts}
            fill={active && t.isCenter ? 'var(--signal-accent)' : 'currentColor'}
            fillOpacity={active && t.isCenter ? 1 : 0.96}
            className="transition-colors duration-200"
          />
        ))}
        {leftTiles.map((t) => (
          <polygon
            key={t.key}
            points={t.pts}
            fill={t.isCenter ? 'var(--signal-accent)' : 'currentColor'}
            fillOpacity={t.isCenter ? (active ? 1 : 0.85) : 0.82}
            className="transition-colors duration-200"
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
 * Brackets expand subtly outward while the slash tilts and illuminates Steel Cobalt.
 */
function BuildCodeIcon({ active }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 transition-transform duration-300 ease-out sm:h-11 sm:w-11"
      style={{ transform: active ? 'scale(1.06)' : 'scale(1)' }}
    >
      <path
        d="M22.5 20.5L11.5 32L22.5 43.5"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: active ? 'translateX(-2.2px)' : 'translateX(0px)',
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <path
        d="M41.5 20.5L52.5 32L41.5 43.5"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: active ? 'translateX(2.2px)' : 'translateX(0px)',
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <path
        d="M35.5 16.5L28.5 47.5"
        stroke={active ? 'var(--signal-accent)' : 'currentColor'}
        strokeWidth="4.6"
        strokeLinecap="round"
        style={{
          transformOrigin: '32px 32px',
          transform: active ? 'rotate(6deg)' : 'rotate(0deg)',
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), stroke 200ms ease',
        }}
      />
    </svg>
  );
}

const PILLARS = [
  {
    id: 'think',
    step: '01',
    word: 'THINK',
    hobbyShort: 'Chess',
    hobbyFull: 'Chess · Strategy',
    description:
      'Chess — thinking moves ahead, weighing trade-offs, and planning clean architecture before writing a single line.',
    Icon: ThinkPawnIcon,
  },
  {
    id: 'solve',
    step: '02',
    word: 'SOLVE',
    hobbyShort: 'Cubing',
    hobbyFull: 'Cubing · Algorithms',
    description:
      "Rubik's Cube — breaking complex problems into repeatable patterns, structured algorithms, and fast execution.",
    Icon: SolveCubeIcon,
  },
  {
    id: 'build',
    step: '03',
    word: 'BUILD',
    hobbyShort: 'Coding',
    hobbyFull: 'Coding · Engineering',
    description:
      'Coding — turning strategy and logic into reliable enterprise workflows and polished, interactive web apps.',
    Icon: BuildCodeIcon,
  },
];

export default function PhilosophyStrip() {
  const prefersReduced = useReducedMotion();
  const stripRef = useRef(null);

  // Authoritative interaction state:
  // - selectedId: toggled strictly by click/tap (never overridden by stale hover)
  // - hoveredId: strictly desktop fine-pointer mouse hover when nothing is selected
  // - suppressedHoverRef: prevents mouse-hover from re-lighting a node right after toggling it OFF
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [pulseState, setPulseState] = useState({ id: null, seq: 0 });
  const [slideDir, setSlideDir] = useState(1);
  const [isFinePointer, setIsFinePointer] = useState(true);
  const suppressedHoverRef = useRef(null);
  const selectedIdRef = useRef(null);
  const prevActiveIndexRef = useRef(-1);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setIsFinePointer(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Crisp bi-directional viewport reveal: replays sequential node -> conduit -> card choreography scrolling up & down!
  const stripInView = useInView(stripRef, {
    once: false,
    amount: 'some',
    margin: '-6% 0px -6% 0px',
  });
  const [fromTop, setFromTop] = useState(false);

  useEffect(() => {
    if (!stripInView && stripRef.current && typeof window !== 'undefined') {
      const rect = stripRef.current.getBoundingClientRect();
      setFromTop(rect.bottom <= window.innerHeight * 0.45);
    }
  }, [stripInView]);

  const entryY = fromTop ? -20 : 22;

  // Click selection ALWAYS takes precedence over hover; hover only previews when nothing is selected
  const activeId = selectedId ?? hoveredId;
  const activeIndex = PILLARS.findIndex((p) => p.id === activeId);
  const activePillar = activeIndex >= 0 ? PILLARS[activeIndex] : null;

  const updateDirection = (nextIndex) => {
    const prev = prevActiveIndexRef.current;
    if (prev >= 0 && nextIndex >= 0 && prev !== nextIndex) {
      setSlideDir(nextIndex > prev ? 1 : -1);
    } else {
      setSlideDir(1);
    }
    prevActiveIndexRef.current = nextIndex;
  };

  const handleToggleNode = (pillar, index) => {
    if (selectedIdRef.current === pillar.id) {
      // Turning OFF: clear hover and suppress re-hover until pointer leaves so it visually deactivates immediately!
      selectedIdRef.current = null;
      suppressedHoverRef.current = pillar.id;
      setSelectedId(null);
      setHoveredId(null);
      updateDirection(-1);
    } else {
      selectedIdRef.current = pillar.id;
      suppressedHoverRef.current = null;
      setSelectedId(pillar.id);
      setHoveredId(null);
      updateDirection(index);
      setPulseState((s) => ({ id: pillar.id, seq: s.seq + 1 }));
    }
  };

  const handleMouseEnter = (e, pillar, index) => {
    if (!isFinePointer || e.pointerType !== 'mouse') return;
    if (suppressedHoverRef.current === pillar.id) return;
    if (selectedIdRef.current === null) {
      updateDirection(index);
      setHoveredId(pillar.id);
    }
  };

  const handleMouseLeave = (e, pillar) => {
    if (e.pointerType !== 'mouse') return;
    if (suppressedHoverRef.current === pillar.id) {
      suppressedHoverRef.current = null;
    }
    setHoveredId((prev) => (prev === pillar.id ? null : prev));
  };

  return (
    <section
      ref={stripRef}
      aria-label="Personal Philosophy — Think, Solve, Build"
      style={{ overflowAnchor: 'none' }}
      className="relative overflow-x-clip border-t border-[var(--border)]/70 bg-[var(--bg-clean)] py-12 sm:py-16"
    >
      {/* Subtle centered Steel Cobalt ambient halo — intensifies gently when a node is active */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: activePillar ? 1 : 0.65,
          background:
            'radial-gradient(ellipse 64% 72% at 50% 46%, color-mix(in srgb, var(--signal-accent) 9%, transparent) 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Eyebrow */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: entryY }}
          animate={
            stripInView
              ? { opacity: 1, y: 0 }
              : prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: entryY }
          }
          transition={
            stripInView
              ? { duration: 0.52, ease: LUX_EASE }
              : { duration: 0.2, ease: 'easeOut' }
          }
          className="mb-7 flex flex-col items-center text-center sm:mb-9"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
              aria-hidden="true"
            />
            <span>Mindset &amp; Craft</span>
          </div>
        </motion.div>

        {/* Horizontal 3-Node Connected Pipeline — optimized column balance for 320px phones to 4K */}
        <div
          className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)_minmax(18px,0.44fr)_minmax(0,1fr)_minmax(18px,0.44fr)_minmax(0,1fr)] items-start sm:grid-cols-[1fr_minmax(52px,1fr)_1fr_minmax(52px,1fr)_1fr]"
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') {
              suppressedHoverRef.current = null;
              setHoveredId(null);
            }
          }}
        >
          {PILLARS.map((pillar, index) => {
            const isActive = activeId === pillar.id;
            const isSelected = selectedId === pillar.id;
            // Upstream nodes along the active pipeline stay softly energized (e.g. clicking BUILD lights THINK -> SOLVE -> BUILD)
            const isUpstreamLit = activeIndex > index;
            const isDimmed = activeId !== null && !isActive && !isUpstreamLit;
            const Icon = pillar.Icon;

            return (
              <Fragment key={pillar.id}>
                {/* Sequential Bi-Directional Node Wrapper (Fragment eliminates display:contents quirks) */}
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: entryY, scale: 0.88 }
                  }
                  animate={
                    stripInView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, y: entryY, scale: 0.88 }
                  }
                  transition={
                    stripInView
                      ? {
                          duration: 0.56,
                          delay: 0.08 + index * 0.14,
                          ease: LUX_EASE,
                        }
                      : { duration: 0.2, ease: 'easeOut' }
                  }
                  className="flex justify-center"
                >
                  <button
                    type="button"
                    onPointerEnter={(e) => handleMouseEnter(e, pillar, index)}
                    onPointerLeave={(e) => handleMouseLeave(e, pillar)}
                    onClick={() => handleToggleNode(pillar, index)}
                    aria-pressed={isSelected}
                    style={{
                      opacity: isDimmed ? 0.56 : isUpstreamLit ? 0.9 : 1,
                      WebkitTapHighlightColor: 'transparent',
                      WebkitTouchCallout: 'none',
                      WebkitUserSelect: 'none',
                    }}
                    className="group relative flex w-full max-w-[112px] cursor-pointer touch-manipulation select-none flex-col items-center text-center transition-opacity duration-200 focus:outline-none sm:max-w-[148px]"
                  >
                    {/* Tactile Spring Circular Emblem Ring (pointer-events-none so button hit-target never shifts on hover/tap) */}
                    <span className="pointer-events-none block transition-transform duration-100 ease-out group-active:scale-[0.93]">
                      <motion.div
                        animate={
                          prefersReduced
                            ? undefined
                            : {
                                y: isActive ? -4 : 0,
                                scale: isActive ? 1.06 : isDimmed ? 0.96 : 1,
                              }
                        }
                        transition={SPRING_NODE}
                        className="relative flex h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-[var(--text-primary)]/75 bg-[var(--surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)] sm:h-[86px] sm:w-[86px] group-focus-visible:ring-2 group-focus-visible:ring-[var(--signal-accent)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--bg-clean)]"
                      >
                        {/* One-shot Steel Cobalt shockwave pulse on selection */}
                        {!prefersReduced && pulseState.id === pillar.id && isSelected && (
                          <motion.span
                            key={pulseState.seq}
                            aria-hidden="true"
                            initial={{ scale: 0.92, opacity: 0.65 }}
                            animate={{ scale: 1.42, opacity: 0 }}
                            transition={{ duration: 0.58, ease: LUX_EASE }}
                            className="pointer-events-none absolute -inset-[2px] rounded-full border-2 border-[var(--signal-accent)]"
                          />
                        )}

                        {/* Precision rotating dashed orbital ring when active */}
                        <span
                          aria-hidden="true"
                          style={{ opacity: isActive ? 1 : 0 }}
                          className="philosophy-orbit pointer-events-none absolute -inset-[7px] rounded-full border border-dashed border-[var(--signal-accent)]/55 transition-opacity duration-300 sm:-inset-[8px]"
                        />

                        {/* Pre-rendered Steel Cobalt active rim & ambient glow (GPU opacity only) */}
                        <span
                          aria-hidden="true"
                          style={{
                            opacity: isActive ? 1 : isUpstreamLit ? 0.45 : 0,
                            boxShadow: isActive
                              ? 'inset 0 0 0 2px var(--signal-accent), 0 0 26px -4px color-mix(in srgb, var(--signal-accent) 62%, transparent)'
                              : 'inset 0 0 0 1.5px var(--signal-accent)',
                          }}
                          className="pointer-events-none absolute -inset-[2px] rounded-full transition-opacity duration-200"
                        />

                        <Icon active={isActive} />
                      </motion.div>
                    </span>

                    {/* Bold Optically Centered Wordmark (THINK / SOLVE / BUILD) */}
                    <span
                      className={`pointer-events-none mt-2.5 pl-[0.18em] font-display text-[11.5px] font-extrabold tracking-[0.18em] transition-colors duration-200 sm:mt-3.5 sm:pl-[0.28em] sm:text-sm sm:tracking-[0.28em] ${
                        isActive
                          ? 'text-[var(--signal-accent)]'
                          : isUpstreamLit
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {pillar.word}
                    </span>

                    {/* Clean Single-Line Hobby Subtitle — zero orphan middot wrapping on narrow phones */}
                    <span
                      className={`pointer-events-none mt-0.5 whitespace-nowrap font-mono text-[10px] tracking-[0.02em] transition-colors duration-200 sm:mt-1 sm:text-[11px] ${
                        isActive ? 'text-[var(--text-secondary)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <span className="sm:hidden">{pillar.hobbyShort}</span>
                      <span className="hidden sm:inline">{pillar.hobbyFull}</span>
                    </span>
                  </button>
                </motion.div>

                {/* Connecting Signal Conduit between Nodes — draws with scroll AND energizes interactively */}
                {index < PILLARS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="relative mt-[31px] flex items-center px-0.5 sm:mt-[42px] sm:px-3"
                  >
                    {/* Base hairline track */}
                    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
                      {/* Sequential Steel Cobalt trace draw */}
                      <motion.div
                        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={
                          stripInView
                            ? { scaleX: 1 }
                            : { scaleX: prefersReduced ? 1 : 0 }
                        }
                        transition={
                          stripInView
                            ? {
                                duration: 0.48,
                                delay: 0.16 + index * 0.14,
                                ease: LUX_EASE,
                              }
                            : { duration: 0.18, ease: 'easeOut' }
                        }
                        style={{
                          transformOrigin: 'left center',
                          opacity: activeIndex > index ? 1 : 0.72,
                          background:
                            'linear-gradient(90deg, color-mix(in srgb, var(--signal-accent) 48%, var(--border)) 0%, var(--signal-accent) 55%, color-mix(in srgb, var(--signal-accent) 48%, var(--border)) 100%)',
                        }}
                        className="absolute inset-0 transition-opacity duration-200"
                      />

                      {/* Live traveling signal light packet when this conduit is energized */}
                      {!prefersReduced && activeIndex > index && (
                        <span
                          className="conduit-pulse absolute inset-y-0 left-0 w-1/2 rounded-full"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent 0%, #ffffff 55%, var(--signal-accent) 100%)',
                          }}
                        />
                      )}
                    </div>

                    {/* Center junction dot — pops in with conduit and glows brightly when energized */}
                    <motion.span
                      initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                      animate={
                        stripInView
                          ? { scale: 1, opacity: 1 }
                          : prefersReduced
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0, opacity: 0 }
                      }
                      transition={
                        stripInView
                          ? {
                              duration: 0.36,
                              delay: 0.24 + index * 0.14,
                              ease: LUX_EASE,
                            }
                          : { duration: 0.16, ease: 'easeOut' }
                      }
                      style={{
                        boxShadow:
                          activeIndex > index
                            ? '0 0 14px 1px color-mix(in srgb, var(--signal-accent) 90%, transparent)'
                            : '0 0 8px color-mix(in srgb, var(--signal-accent) 55%, transparent)',
                      }}
                      className={`absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-[var(--bg-clean)] transition-colors duration-200 ${
                        activeIndex > index
                          ? 'bg-[var(--signal-accent)]'
                          : 'bg-[var(--signal-accent)]/85'
                      }`}
                    />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>

        {/* Hard-Locked Fixed-Height Interactive Manifesto Card (0.00px vertical shift at 320px–4K) */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: entryY, scale: 0.97 }}
          animate={
            stripInView
              ? { opacity: 1, y: 0, scale: 1 }
              : prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: entryY, scale: 0.97 }
          }
          transition={
            stripInView
              ? { duration: 0.56, delay: 0.36, ease: LUX_EASE }
              : { duration: 0.2, ease: 'easeOut' }
          }
          style={{
            contain: 'layout paint',
            boxShadow: 'var(--shadow-card)',
          }}
          className="relative mx-auto mt-6 h-[126px] max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 sm:mt-8 sm:h-[92px]"
        >
          {/* Top Hairline Signal Bar that ignites when a pillar is active */}
          <div
            aria-hidden="true"
            style={{
              opacity: activePillar ? 1 : 0.25,
              background:
                'linear-gradient(90deg, transparent 0%, var(--signal-accent) 50%, transparent 100%)',
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300"
          />

          {/* Top Micro-Status Header Row (Step Badge + Interactive 3-Node Progress Dots) */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)]/60 px-3.5 py-2 sm:px-5">
            <span className="truncate font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[var(--signal-accent)] sm:text-[10.5px] sm:tracking-[0.11em]">
              {activePillar
                ? `${activePillar.step} · ${activePillar.hobbyFull}`
                : isFinePointer
                  ? '01 — 03 · Hover or click a node'
                  : '01 — 03 · Tap a node to explore'}
            </span>

            {/* Interactive Stepper Indicators */}
            <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label="Philosophy steps">
              {PILLARS.map((pillar, idx) => {
                const isDotActive = activeId === pillar.id;
                const isDotLit = activeIndex > idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-label={`Select ${pillar.word}`}
                    aria-pressed={selectedId === pillar.id}
                    onClick={() => handleToggleNode(pillar, idx)}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                    className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--signal-accent)]"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        isDotActive
                          ? 'w-4 bg-[var(--signal-accent)]'
                          : isDotLit
                            ? 'w-1.5 bg-[var(--signal-accent)]/60'
                            : 'w-1.5 bg-[var(--text-muted)]/40 hover:bg-[var(--text-muted)]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Directional Crossfade Body Stage (absolute inset-0 => guaranteed 0.00px layout shift) */}
          <div className="relative h-[calc(100%-34px)] w-full overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.p
                key={activePillar ? activePillar.id : 'idle'}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, x: slideDir * 16, scale: 0.99 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: slideDir * -16, scale: 0.99 }
                }
                transition={{ duration: 0.22, ease: LUX_EASE }}
                className="absolute inset-0 flex items-center justify-center px-3.5 text-center text-[12px] leading-[1.52] text-[var(--text-secondary)] sm:px-6 sm:text-[13.5px] sm:leading-[1.6]"
              >
                {activePillar ? (
                  <span className="max-w-[56ch] [text-wrap:balance]">
                    {activePillar.description}
                  </span>
                ) : (
                  <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 sm:flex-nowrap">
                    <span className="whitespace-nowrap">Strategy on the board</span>
                    <span className="text-[var(--signal-accent)]" aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">Patterns in the cube</span>
                    <span className="text-[var(--signal-accent)]" aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">Precision in the code</span>
                  </span>
                )}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
