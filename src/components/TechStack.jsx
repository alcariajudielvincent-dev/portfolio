import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Layers, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { profile } from '../data/profile';
import { KeycapLogo } from './TechLogos';
import { playKeyDown, playKeyUp } from '../utils/keySound';

const ease = [0.22, 1, 0.36, 1];

// 14 tapered rounded slices (Z = 2px -> 28px) creating a chunky 30px-tall sculpted 3D keycap
const KEY_SLICES = Array.from({ length: 14 }, (_, i) => {
  const t = i / 13;
  const z = (i + 1) * 2;
  const inset = Number((t * 4).toFixed(2));
  const radius = Number((14 - t * 2.5).toFixed(2));
  return { z, inset, radius };
});

// 12 extruded slices (Z = -2px -> -24px) for a thick 24px matte anodized aluminum tray
const TRAY_SLICES = Array.from({ length: 12 }, (_, i) => {
  const z = -(i + 1) * 2;
  const shade = Math.max(8, 23 - i);
  return {
    z,
    color: `rgb(${shade}, ${shade + 2}, ${shade + 5})`,
  };
});

export default function TechStack() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [pressedIds, setPressedIds] = useState(() => new Set());
  const [soundEnabled, setSoundEnabled] = useState(false); // Muted by default
  const [isFinePointer, setIsFinePointer] = useState(true);
  const [boardScale, setBoardScale] = useState(0.95);
  const [parallax, setParallax] = useState({ rx: 0, rz: 0 });

  const pressedRef = useRef(new Set());
  const pressTimestampsRef = useRef({});
  const releaseTimersRef = useRef({});
  const stageRef = useRef(null);

  const skills = profile.keyboardSkills;
  const categories = profile.skillCategories;

  // Hover shows immediately; click pins selection cleanly
  const displayedSkill = hoveredSkill || selectedSkill;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointer = () => setIsFinePointer(mq.matches);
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
    window.addEventListener('resize', syncScale, { passive: true });
    return () => {
      mq.removeEventListener?.('change', syncPointer);
      window.removeEventListener('resize', syncScale);
      Object.values(releaseTimersRef.current).forEach(clearTimeout);
    };
  }, []);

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
    setParallax({
      rx: -ny * 7,
      rz: nx * 7,
    });
  };

  const handleStageLeave = () => {
    setParallax({ rx: 0, rz: 0 });
    setHoveredSkill(null);
  };

  // Optically balance the tilted 3D keyboard's top/bottom peaks with the Detail Card
  const boardTransform = `translate3d(0px, -14px, 0px) scale(${boardScale}) rotateX(${
    53 + parallax.rx
  }deg) rotateZ(${-30 + parallax.rz}deg)`;

  return (
    <section
      id="skills"
      className="scroll-mt-16 overflow-x-clip bg-[var(--bg-clean)] py-14 sm:py-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Centered Header + Hint + Sound Toggle + Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Technologies &amp; Skills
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
                  {active && (
                    <motion.span
                      layoutId="skills-cat-pill"
                      transition={{ duration: 0.22, ease }}
                      className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                    />
                  )}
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
          {/* Ultra-Premium Hardware-Grade Skill Detail Card (proportioned to the 3D Keyboard) */}
          <div className="mx-auto w-full max-w-lg lg:col-span-5 lg:mx-0 lg:max-w-none">
            <div
              style={{ boxShadow: 'var(--shadow-card-hover)' }}
              className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-300"
            >
              {/* Dynamic 2.5px Brand-Colored Top Accent Line */}
              <div
                aria-hidden="true"
                style={{
                  background: displayedSkill
                    ? `linear-gradient(90deg, transparent 0%, ${displayedSkill.color} 50%, transparent 100%)`
                    : 'linear-gradient(90deg, transparent 0%, var(--border) 50%, transparent 100%)',
                }}
                className="h-[2.5px] w-full transition-all duration-300"
              />

              {/* Subtle Ambient Corner Wash matched to active skill */}
              <div
                aria-hidden="true"
                style={{
                  background: displayedSkill
                    ? `radial-gradient(280px circle at 14% 18%, ${displayedSkill.color}18, transparent 70%)`
                    : 'none',
                }}
                className="pointer-events-none absolute inset-0 transition-all duration-300"
              />

              <div className="relative z-10 flex min-h-[270px] flex-col justify-between p-6 sm:min-h-[305px] sm:p-7">
                <AnimatePresence mode="wait">
                  {displayedSkill ? (
                    <motion.div
                      key={displayedSkill.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.16, ease }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div
                            style={{
                              backgroundColor: displayedSkill.color,
                              boxShadow: `0 10px 22px -8px ${displayedSkill.color}99, inset 0 1.5px 1px rgba(255,255,255,0.35)`,
                            }}
                            className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl"
                          >
                            <KeycapLogo
                              logoKey={displayedSkill.logoKey}
                              ink={displayedSkill.ink}
                              className="h-7 w-7"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--text-muted)]">
                              {displayedSkill.category}
                            </p>
                            <h3 className="mt-0.5 truncate font-display text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                              {displayedSkill.name}
                            </h3>
                          </div>
                        </div>
                      </div>

                      {/* Provenance Context Pill */}
                      <div className="mt-3.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                          <span
                            style={{ backgroundColor: displayedSkill.color }}
                            className="h-1.5 w-1.5 rounded-full"
                          />
                          <span>{displayedSkill.context}</span>
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-[1.68] text-[var(--text-secondary)]">
                        {displayedSkill.tagline}
                      </p>

                      {/* Spec Chips */}
                      {displayedSkill.specs?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {displayedSkill.specs.map((spec) => (
                            <span
                              key={spec}
                              className="rounded-lg border border-[var(--border)] bg-[var(--bg-clean)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.16, ease }}
                      className="my-auto py-3"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]">
                        <Layers className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                        {isFinePointer
                          ? 'Hover or click any 3D keycap'
                          : 'Tap any 3D keycap below'}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        Organized into <strong>Languages &amp; Web</strong>,{' '}
                        <strong>Power Platform</strong>, <strong>Databases</strong>, and{' '}
                        <strong>Tools &amp; Styling</strong>. Click a key to pin its details.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Premium Micro-Status Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <span className="inline-flex min-w-0 items-center gap-2 truncate">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-2)]" />
                    <span className="truncate">
                      {displayedSkill
                        ? `${displayedSkill.category.toUpperCase()} · ${displayedSkill.context.toUpperCase()}`
                        : '19 TECHNOLOGIES · 4 CATEGORIES'}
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
                        document
                          .getElementById('works')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="ml-2 inline-flex shrink-0 items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span>Works</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop & Tablet True Isometric 3D Keyboard (>= 640px) */}
          <div className="hidden sm:flex sm:items-center sm:justify-center lg:col-span-7">
            <div className="iso-stage flex min-h-[320px] w-full items-center justify-center py-2 lg:min-h-[340px]">
              <div
                className="iso-board"
                style={{
                  transform: boardTransform,
                  transition: prefersReduced
                    ? 'none'
                    : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Soft Contact Shadow Beneath the Matte Tray */}
                <div
                  aria-hidden="true"
                  className="iso-tray-shadow"
                  style={{ transform: 'translateZ(-28px)' }}
                />

                {/* 24px Extruded Rounded Matte Anodized-Aluminum Tray */}
                {TRAY_SLICES.map((slice) => (
                  <div
                    key={slice.z}
                    aria-hidden="true"
                    className="iso-tray-slice"
                    style={{
                      transform: `translateZ(${slice.z}px)`,
                      backgroundColor: slice.color,
                    }}
                  />
                ))}

                {/* Top Beveled Tray Face */}
                <div className="iso-tray">
                  <div className="iso-well">
                    <div className="iso-grid">
                      {skills.map((skill) => {
                        const isPressed = pressedIds.has(skill.id);
                        const isSelected = displayedSkill?.id === skill.id;
                        const isDimmed =
                          activeCategory !== 'all' &&
                          skill.group !== activeCategory &&
                          !isSelected;

                        return (
                          <button
                            key={skill.id}
                            type="button"
                            data-pressed={isPressed ? 'true' : 'false'}
                            data-selected={isSelected ? 'true' : 'false'}
                            data-dimmed={isDimmed ? 'true' : 'false'}
                            aria-pressed={selectedSkill?.id === skill.id}
                            aria-label={`${skill.name} — ${skill.category}`}
                            style={{
                              '--cap-color': skill.color,
                              '--cap-shade': skill.shade,
                            }}
                            onMouseEnter={() => {
                              if (isFinePointer) setHoveredSkill(skill);
                            }}
                            onMouseLeave={() => {
                              if (isFinePointer) {
                                setHoveredSkill((prev) =>
                                  prev?.id === skill.id ? null : prev
                                );
                              }
                              releaseKey(skill);
                            }}
                            onFocus={() => setHoveredSkill(skill)}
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
              </div>
            </div>
          </div>

          {/* Mobile Centered Tactile 3D 5×4 Keypad (< 640px) — Directly below Detail Card */}
          <div className="mx-auto w-full max-w-sm sm:hidden">
            <div className="rounded-2xl border border-white/10 bg-[#16181C] p-3 pb-4 shadow-[0_16px_34px_-10px_rgba(0,0,0,0.48)]">
              <div className="grid grid-cols-5 gap-2">
                {skills.map((skill) => {
                  const isPressed = pressedIds.has(skill.id);
                  const isSelected = displayedSkill?.id === skill.id;
                  const isDimmed =
                    activeCategory !== 'all' &&
                    skill.group !== activeCategory &&
                    !isSelected;

                  return (
                    <button
                      key={skill.id}
                      type="button"
                      data-pressed={isPressed ? 'true' : 'false'}
                      data-selected={isSelected ? 'true' : 'false'}
                      aria-pressed={selectedSkill?.id === skill.id}
                      aria-label={`${skill.name} — ${skill.category}`}
                      style={{
                        '--cap-color': skill.color,
                        '--cap-shade': skill.shade,
                        opacity: isDimmed ? 0.35 : 1,
                      }}
                      onPointerDown={() => pressKey(skill)}
                      onPointerUp={() => releaseKey(skill)}
                      onPointerLeave={() => releaseKey(skill)}
                      onPointerCancel={() => releaseKey(skill)}
                      onClick={() => {
                        if (!pressedRef.current.has(skill.id)) {
                          tapSkillPill(skill);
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

        {/* Organized Recruiter Quick-Scan Directory (4 Clean Category Groups) */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {groupedSkills.map((group) => {
            const isHighlighted =
              activeCategory === 'all' || activeCategory === group.id;
            return (
              <div
                key={group.id}
                className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-opacity duration-200 ${
                  isHighlighted ? 'opacity-100' : 'opacity-45'
                }`}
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
                        onMouseLeave={() => {
                          if (isFinePointer) {
                            setHoveredSkill((prev) =>
                              prev?.id === skill.id ? null : prev
                            );
                          }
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
                          style={{ backgroundColor: skill.color }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
