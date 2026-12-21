import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Layers, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { profile } from '../data/profile';
import { KeycapLogo } from './TechLogos';
import { playKeyDown, playKeyUp } from '../utils/keySound';
import { smoothScrollToId } from '../utils/smoothScroll';

const ease = [0.22, 1, 0.36, 1];
const LUX_EASE = [0.16, 1, 0.3, 1];

// 7 tapered rounded slices (Z = 4px -> 28px) — crisp 30px 3D keycap with 50% fewer GPU layers
const KEY_SLICES = Array.from({ length: 7 }, (_, i) => {
  const t = i / 6;
  const z = (i + 1) * 4;
  const inset = Number((t * 4).toFixed(2));
  const radius = Number((14 - t * 2.5).toFixed(2));
  return { z, inset, radius };
});

// 6 extruded slices (Z = -4px -> -24px) for a thick 24px CNC aluminum / e-white tray with half the GPU layers
const TRAY_SLICES = Array.from({ length: 6 }, (_, i) => {
  const z = -(i + 1) * 4;
  const pct = Math.round(((5 - i) / 5) * 100);
  return { z, pct: `${pct}%` };
});

export default function TechStack() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [pressedIds, setPressedIds] = useState(() => new Set());
  const [soundEnabled, setSoundEnabled] = useState(false); // Muted by default
  const [isFinePointer, setIsFinePointer] = useState(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const [boardScale, setBoardScale] = useState(0.95);
  const [waveActive, setWaveActive] = useState(false);

  const pressedRef = useRef(new Set());
  const pressTimestampsRef = useRef({});
  const releaseTimersRef = useRef({});
  const waveTimerRef = useRef(null);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  // Trigger immediately when any portion enters view and never re-hide on short mobile viewports
  const sectionInView = useInView(sectionRef, { once: true, amount: 'some' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.01,
  });

  // Cursor micro-parallax (MotionValues so cursor + scroll combine at 60fps without React re-renders)
  const hoverRx = useMotionValue(0);
  const hoverRz = useMotionValue(0);
  const smoothHoverRx = useSpring(hoverRx, { stiffness: 180, damping: 24 });
  const smoothHoverRz = useSpring(hoverRz, { stiffness: 180, damping: 24 });

  // Plateau [0.30..0.70]: board locks 100% still while hovering/clicking, glides cinematically entering/exiting
  const scrollBoardY = useTransform(smoothScroll, [0, 0.3, 0.7, 1], [62, -14, -14, -68]);
  const scrollBoardScale = useTransform(
    smoothScroll,
    [0, 0.3, 0.7, 1],
    [boardScale * 0.86, boardScale, boardScale, boardScale * 0.88]
  );
  const scrollBoardRx = useTransform(smoothScroll, [0, 0.3, 0.7, 1], [64, 53, 53, 44]);
  const scrollBoardRz = useTransform(smoothScroll, [0, 0.3, 0.7, 1], [-40, -30, -30, -21]);

  const combinedRx = useTransform([scrollBoardRx, smoothHoverRx], ([s, h]) => s + h);
  const combinedRz = useTransform([scrollBoardRz, smoothHoverRz], ([s, h]) => s + h);

  const dynamicBoardTransform = useMotionTemplate`translate3d(0px, ${scrollBoardY}px, 0px) scale(${scrollBoardScale}) rotateX(${combinedRx}deg) rotateZ(${combinedRz}deg)`;
  const staticBoardTransform = `translate3d(0px, -14px, 0px) scale(${boardScale}) rotateX(53deg) rotateZ(-30deg)`;

  // Inspector Card glides gently from the left flank on desktop only (always 100% opaque — never stuck dim!)
  const cardX = useTransform(smoothScroll, [0, 0.28, 0.72, 1], [-24, 0, 0, -16]);
  const cardY = useTransform(smoothScroll, [0, 0.28, 0.72, 1], [24, 0, 0, -24]);

  const skills = profile.keyboardSkills;
  const categories = profile.skillCategories;

  // Hover shows immediately; click pins selection cleanly
  const displayedSkill = hoveredSkill || selectedSkill;
  const displayedAccent = displayedSkill
    ? displayedSkill.accentColor || displayedSkill.color
    : null;
  const totalTechCount = useMemo(
    () => skills.filter((s) => !s.isAction).length,
    [skills]
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const deskMq = window.matchMedia('(min-width: 1024px) and (hover: hover)');
    const syncPointer = () => {
      setIsFinePointer(mq.matches);
      setIsDesktop(deskMq.matches);
    };
    const syncScale = () => {
      const w = window.innerWidth;
      if (w >= 1280) setBoardScale(0.96);
      else if (w >= 1024) setBoardScale(0.9);
      else if (w >= 768) setBoardScale(0.86);
      else setBoardScale(0.72);
    };

    syncPointer();
    syncScale();
    mq.addEventListener?.('change', syncPointer);
    deskMq.addEventListener?.('change', syncPointer);
    window.addEventListener('resize', syncScale, { passive: true });
    return () => {
      mq.removeEventListener?.('change', syncPointer);
      deskMq.removeEventListener?.('change', syncPointer);
      window.removeEventListener('resize', syncScale);
      Object.values(releaseTimersRef.current).forEach(clearTimeout);
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    };
  }, []);

  // Trigger the diagonal mechanical entrance wave ONCE per section entry (never replays on key tap/release!)
  useEffect(() => {
    if (waveTimerRef.current) {
      clearTimeout(waveTimerRef.current);
      waveTimerRef.current = null;
    }
    if (sectionInView && !prefersReduced) {
      setWaveActive(true);
      waveTimerRef.current = setTimeout(() => {
        setWaveActive(false);
        waveTimerRef.current = null;
      }, 680);
    } else {
      setWaveActive(false);
    }
  }, [sectionInView, prefersReduced]);

  const indexById = useMemo(() => {
    const map = {};
    skills.forEach((skill, idx) => {
      map[skill.id] = idx;
    });
    return map;
  }, [skills]);

  const groupedSkills = useMemo(() => {
    return categories
      .filter((c) => c.id !== 'all')
      .map((cat) => ({
        ...cat,
        items: skills.filter((s) => s.group === cat.id && !s.isAction),
      }));
  }, [categories, skills]);

  const finishRelease = useCallback(
    (skill) => {
      if (!pressedRef.current.has(skill.id)) return;
      pressedRef.current.delete(skill.id);
      setPressedIds(new Set(pressedRef.current));

      if (soundEnabled) {
        playKeyUp('tactile', {
          isWide: Boolean(skill.isAction),
          keyIndex: indexById[skill.id] ?? 0,
        });
      }
    },
    [soundEnabled, indexById]
  );

  const pressKey = useCallback(
    (skill) => {
      // Immediately end any entrance wave so tapping keys feels 100% crisp and never replays wave bounce
      if (waveTimerRef.current) {
        clearTimeout(waveTimerRef.current);
        waveTimerRef.current = null;
      }
      setWaveActive(false);

      if (releaseTimersRef.current[skill.id]) {
        clearTimeout(releaseTimersRef.current[skill.id]);
        delete releaseTimersRef.current[skill.id];
      }

      if (!pressedRef.current.has(skill.id)) {
        pressedRef.current.add(skill.id);
        pressTimestampsRef.current[skill.id] = Date.now();
        setPressedIds(new Set(pressedRef.current));

        if (soundEnabled) {
          playKeyDown('tactile', {
            isWide: Boolean(skill.isAction),
            keyIndex: indexById[skill.id] ?? 0,
          });
        }
      }

      setSelectedSkill(skill);

      // Auto-switch active category tab if filtered on a different category
      if (skill.group && skill.group !== 'action') {
        setActiveCategory((current) =>
          current !== 'all' && current !== skill.group ? skill.group : current
        );
      }

      if (skill.isAction && skill.targetSection) {
        setTimeout(() => {
          document
            .getElementById(skill.targetSection)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 140);
      }
    },
    [soundEnabled, indexById]
  );

  const releaseKey = useCallback(
    (skill) => {
      if (!pressedRef.current.has(skill.id)) return;
      const elapsed = Date.now() - (pressTimestampsRef.current[skill.id] || 0);
      const minHoldMs = 110;

      if (elapsed < minHoldMs) {
        if (releaseTimersRef.current[skill.id]) {
          clearTimeout(releaseTimersRef.current[skill.id]);
        }
        releaseTimersRef.current[skill.id] = setTimeout(() => {
          delete releaseTimersRef.current[skill.id];
          finishRelease(skill);
        }, minHoldMs - elapsed);
      } else {
        finishRelease(skill);
      }
    },
    [finishRelease]
  );

  const tapSkillPill = useCallback(
    (skill) => {
      pressKey(skill);
      releaseKey(skill);
    },
    [pressKey, releaseKey]
  );

  const handleStageMove = (event) => {
    if (!isFinePointer || prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    hoverRx.set(-ny * 3.5);
    hoverRz.set(nx * 3.5);
  };

  const handleStageLeave = () => {
    hoverRx.set(0);
    hoverRz.set(0);
    setHoveredSkill(null);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{ overflowAnchor: 'none' }}
      className="bg-studio-tint scroll-mt-20 overflow-x-clip border-y border-[var(--border)] py-14 sm:py-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Centered Header + Eyebrow + Hint + Sound Toggle + Category Tabs (replays scrolling up & down) */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={
            sectionInView
              ? { opacity: 1, y: 0 }
              : prefersReduced
                ? { opacity: 1, y: 0 }
                : { opacity: 0.25, y: 14 }
          }
          transition={{ duration: 0.62, ease: LUX_EASE }}
          className="text-center"
        >
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
              aria-hidden="true"
            />
            <span>Interactive Deck</span>
          </div>

          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            <span className="block overflow-hidden pb-0.5">
              <motion.span
                className="block"
                initial={
                  prefersReduced
                    ? { y: 0, opacity: 1 }
                    : { y: '105%', opacity: 0.001 }
                }
                animate={
                  sectionInView
                    ? { y: '0%', opacity: 1 }
                    : prefersReduced
                      ? { y: 0, opacity: 1 }
                      : { y: '28%', opacity: 0.35 }
                }
                transition={{ duration: 0.72, ease: LUX_EASE }}
              >
                Skills &amp; Tech Stack
              </motion.span>
            </span>
          </h2>

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3">
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {isFinePointer ? '(hover or click a key)' : '(tap a keycap)'}
            </p>

            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) {
                  playKeyDown('tactile', { isWide: false, keyIndex: 2 });
                  setTimeout(() => {
                    playKeyUp('tactile', { isWide: false, keyIndex: 2 });
                  }, 85);
                }
              }}
              aria-pressed={soundEnabled}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors active:scale-[0.97] ${
                soundEnabled
                  ? 'border-[var(--accent-2)] bg-[var(--surface)] text-[var(--text-primary)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[var(--accent-2)]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>Sound: {soundEnabled ? 'On' : 'Off'}</span>
            </button>
          </div>

          {/* Centered Category Row Highlighter */}
          <div
            role="tablist"
            aria-label="Highlight technology category on keyboard"
            className="mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-xl px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? 'text-[var(--accent-text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active &&
                    (isDesktop ? (
                      <motion.span
                        layoutId="skills-cat-pill"
                        transition={{ duration: 0.22, ease }}
                        className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                      />
                    ))}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Balanced Single-Viewport Stage: Detail Card (Left / Mobile Top) + 3D Keyboard (Right / Mobile Bottom) */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          className="mt-8 grid items-center gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Ultra-Premium Fixed-Size Hardware Spec Inspector Card (always opacity: 1; desktop-only subtle glide) */}
          <motion.div
            style={
              prefersReduced || !isDesktop
                ? undefined
                : { x: cardX, y: cardY }
            }
            className="mx-auto w-full max-w-lg lg:col-span-5 lg:mx-0 lg:max-w-none"
          >
            <div
              style={{ boxShadow: 'var(--shadow-card-hover)' }}
              className="relative h-[346px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 sm:h-[348px]"
            >
              {/* Dynamic 2.5px Brand-Colored Top Accent Line */}
              <div
                aria-hidden="true"
                style={{
                  background: displayedAccent
                    ? `linear-gradient(90deg, transparent 0%, ${displayedAccent} 50%, transparent 100%)`
                    : 'linear-gradient(90deg, transparent 0%, var(--border) 50%, transparent 100%)',
                }}
                className="h-[2.5px] w-full transition-all duration-300"
              />

              {/* Subtle Ambient Corner Wash matched to active skill */}
              <div
                aria-hidden="true"
                style={{
                  background: displayedAccent
                    ? `radial-gradient(270px circle at 12% 16%, ${displayedAccent}1a, transparent 68%)`
                    : 'radial-gradient(270px circle at 12% 16%, rgba(120,120,130,0.06), transparent 68%)',
                }}
                className="pointer-events-none absolute inset-0 transition-all duration-300"
              />

              <div className="relative z-10 flex h-[calc(100%-2.5px)] flex-col justify-between p-4 sm:p-6">
                <div className="relative flex-1 overflow-hidden">
                  {displayedSkill ? (
                    <motion.div
                      key={displayedSkill.id}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.12, ease: 'easeOut' }}
                      className="absolute inset-0 flex flex-col"
                    >
                      {/* Locked 52px Header Row: Sculpted Plinth + Title + Precision Index */}
                      <div className="flex h-[52px] shrink-0 items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div
                            style={{
                              backgroundColor: displayedSkill.color,
                              boxShadow: `0 10px 22px -8px ${displayedAccent}80, inset 0 1.5px 1px rgba(255,255,255,0.38)`,
                            }}
                            className={`relative flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-2xl ${
                              displayedSkill.ink === 'dark'
                                ? 'border border-black/10'
                                : ''
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/10"
                            />
                            <KeycapLogo
                              logoKey={displayedSkill.logoKey}
                              ink={displayedSkill.ink}
                              className="relative z-10 h-7 w-7"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--text-muted)]">
                              {displayedSkill.category}
                            </p>
                            <h3 className="mt-0.5 truncate font-display text-[22px] font-extrabold leading-tight tracking-[-0.025em] text-[var(--text-primary)] sm:text-2xl">
                              {displayedSkill.name}
                            </h3>
                          </div>
                        </div>

                        <span className="shrink-0 self-start rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-1 font-mono text-[10px] font-semibold tabular-nums text-[var(--text-muted)]">
                          {String((indexById[displayedSkill.id] ?? 0) + 1).padStart(2, '0')} / {totalTechCount}
                        </span>
                      </div>

                      {/* Locked 3-Line Editorial Description (exact 68px slot for 2-line and 3-line text) */}
                      <p className="mt-4 line-clamp-3 h-[68px] shrink-0 overflow-hidden text-[13.5px] leading-[1.6] text-[var(--text-secondary)] sm:text-sm">
                        {displayedSkill.tagline}
                      </p>

                      {/* Fixed-Height Recessed Spec Tray (zero clipping or reflow across all 20 skills on 360px phones) */}
                      <div className="mt-3.5 flex h-[108px] shrink-0 flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 px-3 py-2.5 sm:h-[100px] sm:px-3.5">
                        <div className="flex h-4 shrink-0 items-center gap-1.5">
                          <span
                            style={{ backgroundColor: displayedAccent }}
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                            Focus · {displayedSkill.context}
                          </span>
                        </div>

                        {displayedSkill.specs?.length > 0 && (
                          <div className="mt-2 flex flex-wrap content-start gap-1 sm:gap-1.5">
                            {displayedSkill.specs.map((spec) => (
                              <span
                                key={spec}
                                className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-[3px] font-mono text-[10px] font-medium leading-tight text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-2.5 sm:py-[3.5px] sm:text-[10.5px]"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.12, ease: 'easeOut' }}
                      className="absolute inset-0 flex flex-col"
                    >
                      {/* Identical 52px Header Skeleton in Idle State */}
                      <div className="flex h-[52px] shrink-0 items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]">
                            <Layers className="h-5 w-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--text-muted)]">
                              Interactive Stack
                            </p>
                            <h3 className="mt-0.5 truncate font-display text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-[22px]">
                              {isFinePointer ? 'Pick a keycap' : 'Tap a keycap'}
                            </h3>
                          </div>
                        </div>

                        <span className="shrink-0 self-start rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-1 font-mono text-[10px] font-semibold tabular-nums text-[var(--text-muted)]">
                          00 / {totalTechCount}
                        </span>
                      </div>

                      {/* Matching 68px Description Slot */}
                      <p className="mt-4 line-clamp-3 h-[68px] shrink-0 overflow-hidden text-[13.5px] leading-[1.6] text-[var(--text-secondary)] sm:text-sm">
                        {isFinePointer
                          ? 'Glide across the 3D mechanical board to preview each technology, or click any keycap to pin its specification card.'
                          : 'Tap any 3D keycap below to inspect how I use each technology across web apps and internal Power Platform tools.'}
                      </p>

                      {/* Matching Recessed Tray Previewing All 4 Categories */}
                      <div className="mt-3.5 flex h-[108px] shrink-0 flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 px-3 py-2.5 sm:h-[100px] sm:px-3.5">
                        <div className="flex h-4 shrink-0 items-center gap-1.5">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-2)]" />
                          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                            Organized Across {groupedSkills.length} Groups
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap content-start gap-1.5">
                          {groupedSkills.map((group) => (
                            <span
                              key={group.id}
                              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-[3.5px] font-mono text-[10.5px] font-medium leading-tight text-[var(--text-secondary)]"
                            >
                              {group.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Precision Status Footer (always locked to card bottom) */}
                <div className="mt-auto flex h-[34px] shrink-0 items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex min-w-0 items-center gap-2 truncate">
                    <span
                      style={
                        displayedSkill && selectedSkill?.id !== displayedSkill.id
                          ? { backgroundColor: displayedAccent }
                          : undefined
                      }
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        !displayedSkill || selectedSkill?.id === displayedSkill.id
                          ? 'bg-[var(--accent-2)]'
                          : ''
                      }`}
                    />
                    <span className="truncate">
                      {displayedSkill
                        ? selectedSkill?.id === displayedSkill.id
                          ? 'PINNED SELECTION'
                          : isFinePointer
                            ? 'LIVE PREVIEW · CLICK TO PIN'
                            : 'ACTIVE SELECTION'
                        : `${totalTechCount} TECHNOLOGIES · ${groupedSkills.length} CATEGORIES`}
                    </span>
                  </span>

                  {selectedSkill ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSkill(null);
                        setHoveredSkill(null);
                      }}
                      className="ml-2 inline-flex shrink-0 items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  ) : (
                    <a
                      href="#works"
                      onClick={(e) => {
                        e.preventDefault();
                        smoothScrollToId('works', 76);
                      }}
                      className="ml-2 inline-flex shrink-0 items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span>Projects</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Desktop & Tablet True Isometric 3D Keyboard (>= 640px) — Scroll-driven 3D pitch, yaw & scale */}
          <div className="hidden sm:flex sm:items-center sm:justify-center lg:col-span-7">
            <div className="iso-stage flex min-h-[320px] w-full items-center justify-center py-2 lg:min-h-[340px]">
              <motion.div
                className="iso-board"
                style={{
                  transform: prefersReduced
                    ? staticBoardTransform
                    : dynamicBoardTransform,
                }}
              >
                {/* Soft Contact Shadow Beneath the Matte Tray */}
                <div
                  aria-hidden="true"
                  className="iso-tray-shadow"
                  style={{ transform: 'translateZ(-28px)' }}
                />

                {/* 24px Extruded Rounded CNC Aluminum (Light) / E-White (Dark) Tray */}
                {TRAY_SLICES.map((slice) => (
                  <div
                    key={slice.z}
                    aria-hidden="true"
                    className="iso-tray-slice"
                    style={{
                      transform: `translateZ(${slice.z}px)`,
                      '--slice-pct': slice.pct,
                    }}
                  />
                ))}

                {/* Top Beveled Tray Face */}
                <div
                  className="iso-tray"
                  onMouseLeave={() => {
                    if (isFinePointer) setHoveredSkill(null);
                  }}
                >
                  <div className="iso-well">
                    <div className="iso-grid">
                      {skills.map((skill, idx) => {
                        const isPressed = pressedIds.has(skill.id);
                        const isSelected = displayedSkill?.id === skill.id;
                        const isDimmed =
                          activeCategory !== 'all' &&
                          skill.group !== activeCategory &&
                          !isSelected;
                        const waveDelay = `${(Math.floor(idx / 5) + (idx % 5)) * 34}ms`;

                        return (
                          <button
                            key={skill.id}
                            type="button"
                            data-pressed={isPressed ? 'true' : 'false'}
                            data-wave={waveActive ? 'true' : 'false'}
                            data-selected={isSelected ? 'true' : 'false'}
                            data-dimmed={isDimmed ? 'true' : 'false'}
                            aria-pressed={selectedSkill?.id === skill.id}
                            aria-label={`${skill.name} — ${skill.category}`}
                            style={{
                              '--cap-color': skill.color,
                              '--cap-shade': skill.shade,
                              '--wave-delay': waveDelay,
                            }}
                            onMouseEnter={() => {
                              if (isFinePointer) setHoveredSkill(skill);
                            }}
                            onMouseLeave={() => {
                              releaseKey(skill);
                            }}
                            onFocus={(e) => {
                              if (e.currentTarget.matches(':focus-visible')) {
                                setHoveredSkill(skill);
                              }
                            }}
                            onBlur={() =>
                              setHoveredSkill((prev) =>
                                prev?.id === skill.id ? null : prev
                              )
                            }
                            onPointerDown={() => pressKey(skill)}
                            onPointerUp={() => releaseKey(skill)}
                            onPointerCancel={() => releaseKey(skill)}
                            onKeyDown={(e) => {
                              if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                                e.preventDefault();
                                pressKey(skill);
                              }
                            }}
                            onKeyUp={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                releaseKey(skill);
                              }
                            }}
                            className="iso-key"
                          >
                            <span aria-hidden="true" className="iso-key-socket" />

                            {KEY_SLICES.map((slice) => (
                              <span
                                key={slice.z}
                                aria-hidden="true"
                                className="iso-key-slice"
                                style={{
                                  inset: `${slice.inset}px`,
                                  borderRadius: `${slice.radius}px`,
                                  transform: `translateZ(${slice.z}px)`,
                                }}
                              />
                            ))}

                            <span className="iso-key-top">
                              <KeycapLogo
                                logoKey={skill.logoKey}
                                ink={skill.ink}
                                className="h-7 w-7 drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]"
                              />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Mobile Centered Tactile 3D 5×4 Keypad (< 640px) — 100% locked position, zero scroll/tap jitter */}
          <div className="mx-auto w-full max-w-sm sm:hidden">
            <div
              style={{
                backgroundColor: 'var(--kb-mob-bg)',
                borderColor: 'var(--kb-mob-border)',
              }}
              className="rounded-2xl border p-3 pb-4 shadow-[0_16px_34px_-10px_rgba(0,0,0,0.48)] transition-colors duration-200"
            >
              <div className="grid grid-cols-5 gap-2">
                {skills.map((skill, idx) => {
                  const isPressed = pressedIds.has(skill.id);
                  const isSelected = displayedSkill?.id === skill.id;
                  const isDimmed =
                    activeCategory !== 'all' &&
                    skill.group !== activeCategory &&
                    !isSelected;
                  const waveDelay = `${(Math.floor(idx / 5) + (idx % 5)) * 34}ms`;

                  return (
                    <button
                      key={skill.id}
                      type="button"
                      data-pressed={isPressed ? 'true' : 'false'}
                      data-wave={waveActive ? 'true' : 'false'}
                      data-selected={isSelected ? 'true' : 'false'}
                      aria-pressed={selectedSkill?.id === skill.id}
                      aria-label={`${skill.name} — ${skill.category}`}
                      style={{
                        '--cap-color': skill.color,
                        '--cap-shade': skill.shade,
                        '--wave-delay': waveDelay,
                        opacity: isDimmed ? 0.35 : 1,
                      }}
                      onPointerDown={() => pressKey(skill)}
                      onPointerUp={() => releaseKey(skill)}
                      onPointerCancel={() => releaseKey(skill)}
                      onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                          e.preventDefault();
                          pressKey(skill);
                        }
                      }}
                      onKeyUp={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          releaseKey(skill);
                        }
                      }}
                      className="mob-key flex min-h-[54px] w-full touch-manipulation flex-col items-center justify-center rounded-xl p-1.5"
                    >
                      <KeycapLogo
                        logoKey={skill.logoKey}
                        ink={skill.ink}
                        className="h-6 w-6"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Organized Recruiter Quick-Scan Directory (4 Clean Category Groups, bidirectional stagger) */}
        <div
          onMouseLeave={() => {
            if (isFinePointer) setHoveredSkill(null);
          }}
          className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {groupedSkills.map((group, gIdx) => {
            const isHighlighted =
              activeCategory === 'all' || activeCategory === group.id;
            return (
              <motion.div
                key={group.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={
                  sectionInView
                    ? { opacity: isHighlighted ? 1 : 0.45, y: 0 }
                    : prefersReduced
                      ? { opacity: isHighlighted ? 1 : 0.45, y: 0 }
                      : { opacity: 0.18, y: 14 }
                }
                transition={{
                  duration: 0.55,
                  delay: gIdx * 0.06,
                  ease: LUX_EASE,
                }}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {group.label}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => {
                    const active = displayedSkill?.id === skill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onMouseEnter={() => {
                          if (isFinePointer) setHoveredSkill(skill);
                        }}
                        onClick={() => tapSkillPill(skill)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono text-[11px] transition-colors ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-text)]'
                            : 'border-[var(--border)] bg-[var(--bg-clean)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor: skill.accentColor || skill.color,
                          }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
