import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const easeSmooth = [0.22, 1, 0.36, 1];
const easeTwist = [0.32, 0.04, 0.16, 1];
const easeShutter = [0.76, 0, 0.24, 1];

const STRIDE = 28; // 28px cubie pitch -> 84x84x84px full 3x3x3 cube
const CUBIE = 25; // 25px solid cubie with crisp 3px seams
const HALF = CUBIE / 2;

// Exact 3x3 integer rotation matrices matching CSS rotateX / rotateY right-hand rule
function rotMatrix(axis, deg) {
  if (axis === 'x') {
    return deg === 90
      ? [
          [1, 0, 0],
          [0, 0, -1],
          [0, 1, 0],
        ]
      : [
          [1, 0, 0],
          [0, 0, 1],
          [0, -1, 0],
        ];
  }
  return deg === 90
    ? [
        [0, 0, 1],
        [0, 1, 0],
        [-1, 0, 0],
      ]
    : [
        [0, 0, -1],
        [0, 1, 0],
        [1, 0, 0],
      ];
}

function mulMatVec(m, v) {
  return [
    m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
    m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
    m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2],
  ];
}

function mulMatMat(a, b) {
  const out = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      out[r][c] = a[r][0] * b[0][c] + a[r][1] * b[1][c] + a[r][2] * b[2][c];
    }
  }
  return out;
}

function toMatrix3d(pos, rot) {
  const tx = pos[0] * STRIDE;
  const ty = pos[1] * STRIDE;
  const tz = pos[2] * STRIDE;
  return `matrix3d(${rot[0][0]},${rot[1][0]},${rot[2][0]},0,${rot[0][1]},${rot[1][1]},${rot[2][1]},0,${rot[0][2]},${rot[1][2]},${rot[2][2]},0,${tx},${ty},${tz},1)`;
}

/**
 * 3 sequential Rubik's solve moves:
 * 1. U (Top layer y=-1, rotateY +90°): aligns top white bar
 * 2. E (Middle equator y=0, rotateY -90°): sweeps Steel Cobalt blue center from Right face to Front center
 * 3. R (Right layer x=+1, rotateX +90°): rolls both curved D-corners cleanly into place!
 */
const SOLVE_MOVES = [
  { id: 'U', axis: 'y', layer: -1, deg: 90, duration: 0.46 },
  { id: 'E', axis: 'y', layer: 0, deg: -90, duration: 0.46 },
  { id: 'R', axis: 'x', layer: 1, deg: 90, duration: 0.48 },
];

function inSlice(cubie, move) {
  return move.axis === 'x' ? cubie.pos[0] === move.layer : cubie.pos[1] === move.layer;
}

function applyMoveToCubies(cubies, move, invert = false) {
  const deg = invert ? -move.deg : move.deg;
  const m = rotMatrix(move.axis, deg);
  return cubies.map((c) => {
    if (!inSlice(c, move)) return c;
    return {
      ...c,
      pos: mulMatVec(m, c.pos),
      rot: mulMatMat(m, c.rot),
    };
  });
}

function buildScrambledCube() {
  const identity = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ];

  const solved = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;

        let front = null;
        if (z === 1) {
          if (x === 0 && y === 0) {
            front = { kind: 'center', shape: 'rect' };
          } else if (x === 1 && y === -1) {
            front = { kind: 'd-tile', shape: 'arcTopRight' };
          } else if (x === 1 && y === 1) {
            front = { kind: 'd-tile', shape: 'arcBotRight' };
          } else {
            front = { kind: 'd-tile', shape: 'rect' };
          }
        }

        solved.push({
          id: `${x}_${y}_${z}`,
          isFrontSolved: z === 1,
          isCenterCore: x === 0 && y === 0 && z === 1,
          pos: [x, y, z],
          rot: identity,
          faces: {
            front,
            back: z === -1 ? { kind: 'B-back', shape: 'rect' } : null,
            right: x === 1 ? { kind: 'B-side', shape: 'rect' } : null,
            left: x === -1 ? { kind: 'B-side', shape: 'rect' } : null,
            top: y === -1 ? { kind: 'B-top', shape: 'rect' } : null,
            bottom: y === 1 ? { kind: 'B-back', shape: 'rect' } : null,
          },
        });
      }
    }
  }

  let scrambled = solved;
  for (let i = SOLVE_MOVES.length - 1; i >= 0; i--) {
    scrambled = applyMoveToCubies(scrambled, SOLVE_MOVES[i], true);
  }
  return scrambled;
}

function StickerSVG({ face, palette, isSolved }) {
  if (!face) return null;

  let fill = palette.blackSticker;
  let stroke = palette.blackBorder;

  if (face.kind === 'center') {
    fill = palette.accentBlue;
    stroke = 'none';
  } else if (face.kind === 'd-tile') {
    fill = isSolved ? palette.dStickerSolved : palette.whiteSticker;
    stroke = isSolved ? 'none' : palette.whiteBorder;
  } else if (face.kind === 'B-top') {
    fill = palette.blackTopSticker;
    stroke = palette.blackBorderTop;
  } else if (face.kind === 'B-side') {
    fill = palette.blackSideSticker;
    stroke = palette.blackBorder;
  }

  if (face.shape === 'arcTopRight') {
    return (
      <svg viewBox="0 0 10 10" className="h-full w-full" aria-hidden="true">
        <path
          d="M0.7 0.7A8.6 8.6 0 0 1 9.3 9.3H2.1A1.4 1.4 0 0 1 0.7 7.9Z"
          fill={fill}
        />
      </svg>
    );
  }

  if (face.shape === 'arcBotRight') {
    return (
      <svg viewBox="0 0 10 10" className="h-full w-full" aria-hidden="true">
        <path
          d="M0.7 2.1A1.4 1.4 0 0 1 2.1 0.7H9.3A8.6 8.6 0 0 1 0.7 9.3Z"
          fill={fill}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 10 10" className="h-full w-full" aria-hidden="true">
      <rect
        x="0.7"
        y="0.7"
        width="8.6"
        height="8.6"
        rx="1.4"
        fill={fill}
        stroke={stroke !== 'none' ? stroke : undefined}
        strokeWidth={stroke !== 'none' ? '0.35' : undefined}
      />
    </svg>
  );
}

export default function StartupIntro({ theme, onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);
  const [solved, setSolved] = useState(false);

  // Permanently mounted 26 cubies (ZERO DOM unmount/remount between moves)
  const initialCubies = useMemo(() => buildScrambledCube(), []);
  const cubiesStateRef = useRef(initialCubies);
  const cubieElsRef = useRef({});
  const cubeHolderRef = useRef(null);

  const isDark = theme === 'dark';
  const palette = useMemo(
    () => ({
      plastic: isDark ? '#0B0C10' : '#181A20',
      dStickerSolved: isDark ? '#F2F1EE' : '#161616',
      whiteSticker: '#F2F1EE',
      whiteBorder: 'rgba(255,255,255,0.25)',
      blackTopSticker: '#2F3440',
      blackSideSticker: '#242832',
      blackSticker: '#1E2129',
      blackBorder: 'rgba(255,255,255,0.14)',
      blackBorderTop: 'rgba(255,255,255,0.2)',
      accentBlue: isDark ? '#7AA2E3' : '#2F5D9B',
    }),
    [isDark]
  );

  // Lock page scrolling strictly while overlay is active
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Smooth, 100% preserve-3d-safe GPU-driven intro & Rubik's Cube solve sequence
  // CRITICAL: Never animate `opacity < 1` on the preserve-3d cube holder (CSS flattens 3D when opacity < 1!).
  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    let cancelled = false;
    let activeControls = null;
    const timers = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        const t = setTimeout(resolve, ms);
        timers.push(t);
      });

    const waitNextFrames = () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      });

    // Reset cubies cleanly in case React StrictMode re-runs the effect in dev
    cubiesStateRef.current = initialCubies;
    for (let i = 0; i < initialCubies.length; i++) {
      const c = initialCubies[i];
      const el = cubieElsRef.current[c.id];
      if (el) el.style.transform = toMatrix3d(c.pos, c.rot);
    }

    // Start cube slightly scaled down & subtly rotated (ALWAYS opacity: 1 so 3D never flattens!)
    const setHolderTransform = (s, y, rx, ry) => {
      if (cubeHolderRef.current) {
        cubeHolderRef.current.style.transform = `translate3d(0px, ${y}px, 0px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    };
    setHolderTransform(0.76, 16, -30, -46);

    const runSequence = async () => {
      // Let initial React hydration paint settle before animating so Frame 1 is locked at 60/120fps
      await waitNextFrames();
      await wait(80);
      if (cancelled) return;

      // Simple, silky 3D pop-up entrance (scale + rise + gentle isometric settle, pure 3D!)
      await new Promise((resolve) => {
        activeControls = animate(0, 1, {
          duration: 0.44,
          ease: easeSmooth,
          onUpdate: (t) => {
            if (cancelled) return;
            const s = 0.76 + 0.24 * t;
            const y = 16 * (1 - t);
            const rx = -30 + 6 * t; // -30 -> -24
            const ry = -46 + 14 * t; // -46 -> -32
            setHolderTransform(s, y, rx, ry);
          },
          onComplete: resolve,
        });
      });

      if (cancelled) return;
      await wait(120);
      if (cancelled) return;

      // 3 silky sequential Rubik's Cube slice moves (zero DOM remounts, zero React re-renders)
      for (let mIdx = 0; mIdx < SOLVE_MOVES.length; mIdx++) {
        if (cancelled) return;
        const move = SOLVE_MOVES[mIdx];
        const sliceList = cubiesStateRef.current
          .filter((c) => inSlice(c, move))
          .map((c) => ({
            id: c.id,
            base: toMatrix3d(c.pos, c.rot),
          }));

        await new Promise((resolve) => {
          activeControls = animate(0, move.deg, {
            duration: move.duration,
            ease: easeTwist,
            onUpdate: (angle) => {
              if (cancelled) return;
              const prefix =
                move.axis === 'x' ? `rotateX(${angle}deg)` : `rotateY(${angle}deg)`;
              for (let i = 0; i < sliceList.length; i++) {
                const el = cubieElsRef.current[sliceList[i].id];
                if (el) el.style.transform = `${prefix} ${sliceList[i].base}`;
              }
            },
            onComplete: resolve,
          });
        });

        if (cancelled) return;

        // Commit exact integer matrix seamlessly on the exact same frame
        cubiesStateRef.current = applyMoveToCubies(cubiesStateRef.current, move, false);
        for (let i = 0; i < cubiesStateRef.current.length; i++) {
          const c = cubiesStateRef.current[i];
          const el = cubieElsRef.current[c.id];
          if (el) el.style.transform = toMatrix3d(c.pos, c.rot);
        }

        if (mIdx < SOLVE_MOVES.length - 1) {
          await wait(65);
        }
      }

      if (cancelled) return;
      setSolved(true);

      // Smoothly flatten the solved 3D cube straight-on into the crisp 2D DielMark
      await new Promise((resolve) => {
        activeControls = animate(0, 1, {
          duration: 0.46,
          ease: easeSmooth,
          onUpdate: (t) => {
            if (cancelled) return;
            const s = 1 - 0.04 * t;
            const rx = -24 * (1 - t);
            const ry = -32 * (1 - t);
            setHolderTransform(s, 0, rx, ry);
          },
          onComplete: resolve,
        });
      });

      if (cancelled) return;

      // Hold the solved "D" + DIEL.DEV lockup comfortably, then trigger split-shutter reveal
      await wait(1150);
      if (cancelled) return;
      setVisible(false);
      onComplete?.();
    };

    runSequence();

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        cancelled = true;
        activeControls?.stop();
        timers.forEach(clearTimeout);
        setVisible(false);
        onComplete?.();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelled = true;
      activeControls?.stop();
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReduced, initialCubies, onComplete]);

  const skipIntro = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          aria-label="DIEL.DEV Rubik's Cube startup animation"
          onClick={skipIntro}
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, pointerEvents: 'none' }}
          transition={{ duration: 0.66 }}
          className="fixed inset-0 z-[100] flex cursor-pointer select-none items-center justify-center overflow-hidden"
        >
          {/* Top Shutter Curtain (overlapped +2px -> ZERO mid-screen line before exit) */}
          <motion.div
            aria-hidden="true"
            initial={{ y: '0%' }}
            exit={{ y: '-102%' }}
            transition={{ duration: 0.56, delay: 0.08, ease: easeShutter }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[calc(50%+2px)] bg-[var(--bg-tint)] will-change-transform"
          />

          {/* Bottom Shutter Curtain (overlapped +2px -> ZERO mid-screen line before exit) */}
          <motion.div
            aria-hidden="true"
            initial={{ y: '0%' }}
            exit={{ y: '102%' }}
            transition={{ duration: 0.56, delay: 0.08, ease: easeShutter }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[calc(50%+2px)] bg-[var(--bg-tint)] will-change-transform"
          />

          {/* Seamless Single Radial Studio Halo */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: easeSmooth }}
            style={{
              background: isDark
                ? 'radial-gradient(circle 320px at 50% 50%, rgba(122, 162, 227, 0.14), transparent 72%)'
                : 'radial-gradient(circle 320px at 50% 50%, rgba(47, 93, 155, 0.12), transparent 72%)',
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Steel Cobalt Aperture Line — hidden during solve, flashes ONLY as shutters split open */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            exit={{ scaleX: [0, 1, 1], opacity: [0, 0.9, 0] }}
            transition={{ duration: 0.42, ease: easeSmooth }}
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${palette.accentBlue} 50%, transparent 100%)`,
            }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-[1.5px] -translate-y-1/2"
          />

          {/* Center Lockup: True 3D Cube (NEVER opacity < 1!) + Expanding DIEL.DEV */}
          <motion.div
            exit={{ y: -32, scale: 1.05, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeSmooth }}
            className="relative z-20 flex flex-col items-center sm:flex-row"
          >
            {/* 3D Perspective Stage */}
            <div
              style={{ perspective: 900, width: 120, height: 120 }}
              className="relative flex shrink-0 items-center justify-center"
            >
              {/* Subtle sibling fade-in veil over ONLY the 3D stage (fades out cleanly without EVER flattening preserve-3d!) */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.34, delay: 0.06, ease: easeSmooth }}
                className="pointer-events-none absolute -inset-8 z-30 rounded-full bg-[var(--bg-tint)]"
              />

              {/* Expanding Steel Cobalt Solve Shockwave Ring */}
              <AnimatePresence>
                {solved && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.62, opacity: 0.8 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{ duration: 0.68, ease: easeSmooth }}
                    style={{ borderColor: palette.accentBlue }}
                    className="pointer-events-none absolute inset-3 rounded-2xl border-2"
                  />
                )}
              </AnimatePresence>

              {/* True 3D Cube Camera Holder (strictly opacity: 1 at all times!) */}
              <div
                ref={cubeHolderRef}
                style={{
                  position: 'relative',
                  width: 0,
                  height: 0,
                  transformStyle: 'preserve-3d',
                  transform:
                    'translate3d(0px, 16px, 0px) scale(0.76) rotateX(-30deg) rotateY(-46deg)',
                  willChange: 'transform',
                }}
              >
                {cubiesStateRef.current.map((cubie) => {
                  const hideCubie = solved && !cubie.isFrontSolved;
                  const sideOpacity = solved ? 0 : 1;
                  const faceStyleBase = {
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 4,
                    backgroundColor:
                      solved && cubie.isFrontSolved ? 'transparent' : palette.plastic,
                    backfaceVisibility: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: solved && cubie.isFrontSolved ? 0 : 1.5,
                    transition:
                      'opacity 320ms ease, background-color 320ms ease, padding 320ms ease',
                  };

                  return (
                    <div
                      key={cubie.id}
                      ref={(el) => {
                        if (el) cubieElsRef.current[cubie.id] = el;
                      }}
                      style={{
                        position: 'absolute',
                        left: -HALF,
                        top: -HALF,
                        width: CUBIE,
                        height: CUBIE,
                        transformStyle: 'preserve-3d',
                        transform: toMatrix3d(cubie.pos, cubie.rot),
                        opacity: hideCubie ? 0 : 1,
                        transition: 'opacity 320ms ease',
                        willChange: 'transform',
                      }}
                    >
                      <div
                        style={{
                          ...faceStyleBase,
                          transform: `translateZ(${HALF}px)`,
                          filter:
                            solved && cubie.isCenterCore
                              ? `drop-shadow(0 0 10px ${palette.accentBlue}99)`
                              : 'none',
                        }}
                      >
                        <StickerSVG
                          face={cubie.faces.front}
                          palette={palette}
                          isSolved={solved}
                        />
                      </div>

                      <div
                        style={{
                          ...faceStyleBase,
                          opacity: sideOpacity,
                          transform: `rotateY(180deg) translateZ(${HALF}px)`,
                        }}
                      >
                        <StickerSVG
                          face={cubie.faces.back}
                          palette={palette}
                          isSolved={solved}
                        />
                      </div>

                      <div
                        style={{
                          ...faceStyleBase,
                          opacity: sideOpacity,
                          transform: `rotateY(90deg) translateZ(${HALF}px)`,
                        }}
                      >
                        <StickerSVG
                          face={cubie.faces.right}
                          palette={palette}
                          isSolved={solved}
                        />
                      </div>

                      <div
                        style={{
                          ...faceStyleBase,
                          opacity: sideOpacity,
                          transform: `rotateY(-90deg) translateZ(${HALF}px)`,
                        }}
                      >
                        <StickerSVG
                          face={cubie.faces.left}
                          palette={palette}
                          isSolved={solved}
                        />
                      </div>

                      <div
                        style={{
                          ...faceStyleBase,
                          opacity: sideOpacity,
                          transform: `rotateX(90deg) translateZ(${HALF}px)`,
                        }}
                      >
                        <StickerSVG
                          face={cubie.faces.top}
                          palette={palette}
                          isSolved={solved}
                        />
                      </div>

                      <div
                        style={{
                          ...faceStyleBase,
                          opacity: sideOpacity,
                          transform: `rotateX(-90deg) translateZ(${HALF}px)`,
                        }}
                      >
                        <StickerSVG
                          face={cubie.faces.bottom}
                          palette={palette}
                          isSolved={solved}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wordmark Expands Smoothly Right Beside the Solved "D" */}
            <motion.div
              initial={{ width: 0, opacity: 0, marginLeft: 0 }}
              animate={
                solved
                  ? { width: 'auto', opacity: 1, marginLeft: 12 }
                  : { width: 0, opacity: 0, marginLeft: 0 }
              }
              transition={{ duration: 0.44, ease: easeSmooth }}
              className="overflow-hidden whitespace-nowrap py-1 text-center sm:text-left"
            >
              <div className="flex flex-col px-1">
                <span className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
                  DIEL
                  <span style={{ color: palette.accentBlue }}>.</span>
                  DEV
                </span>
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={solved ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.32, delay: 0.16, ease: easeSmooth }}
                  className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]"
                >
                  Web Developer · CompTech
                </motion.span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
