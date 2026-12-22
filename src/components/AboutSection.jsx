import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, MapPin, ScanEye } from 'lucide-react';
import { profile } from '../data/profile';
import { smoothScrollToId } from '../utils/smoothScroll';

// Luxury exponential ease-out used by high-craft editorial & product studios
const LUX_EASE = [0.16, 1, 0.3, 1];

function useManilaTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const fmt = () => {
      try {
        return new Intl.DateTimeFormat('en-PH', {
          timeZone: 'Asia/Manila',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
      } catch {
        return '';
      }
    };
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/**
 * Interactive Reveal Portrait Stage (Left Column)
 * ------------------------------------------------
 * Smooth 60fps damped-spring cursor-tracking radial reveal lens with inner depth
 * parallax, ready to plug in any chosen interactive portrait/alter-ego layer.
 */
function AboutPortraitStage({ localTime, sectionInView }) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef(null);
  const coordRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchScanning, setIsTouchScanning] = useState(false);
  const [suitLocked, setSuitLocked] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const suitLockedRef = useRef(false);
  const lastTouchHandledRef = useRef(0);

  const animRef = useRef({
    tx: 200,
    ty: 200,
    cx: 200,
    cy: 200,
    vx: 0,
    vy: 0,
    tr: 0,
    cr: 0,
    px: 0,
    py: 0,
    tpx: 0,
    tpy: 0,
    raf: null,
  });

  useEffect(() => {
    suitLockedRef.current = suitLocked;
  }, [suitLocked]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: none) or (pointer: coarse)');
    const sync = () => setIsTouch(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Native non-passive touch handler:
  // - Quick vertical flick -> normal page scroll (never hijacks scrolling)
  // - Hold (130ms) or horizontal swipe -> live thumb-following Cyber-Suit spotlight
  //   (offset 34px above fingertip so your thumb never blocks the emblem or visor!)
  // - Quick tap -> smooth full-suit lock/unlock toggle
  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced) return;

    let mode = 'idle'; // 'idle' | 'pending' | 'scanning' | 'scrolling'
    let startX = 0;
    let startY = 0;
    let lastClientX = 0;
    let lastClientY = 0;
    let holdTimer = null;

    const clearHold = () => {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
    };

    const aimSpotlight = (clientX, clientY, snapOrigin = false) => {
      const rect = el.getBoundingClientRect();
      const x = Math.max(16, Math.min(rect.width - 16, clientX - rect.left));
      // Offset 34px above thumb so the glowing visor / chest emblem stays clearly visible
      const y = Math.max(44, Math.min(rect.height - 24, clientY - rect.top - 34));
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      const s = animRef.current;

      if (snapOrigin) {
        s.cx = x;
        s.cy = y;
        s.vx = 0;
        s.vy = 0;
      }
      s.tx = x;
      s.ty = y;
      s.tr = Math.max(132, rect.width * 0.41);
      s.tpx = -nx * 5;
      s.tpy = -ny * 5;
      el.__kickReveal?.();
    };

    const beginScanning = (clientX, clientY) => {
      mode = 'scanning';
      setIsTouch(true);
      setIsTouchScanning(true);
      // If suit was locked, switch smoothly back to live lens while dragging
      if (suitLockedRef.current) {
        suitLockedRef.current = false;
        setSuitLocked(false);
      }
      try {
        navigator.vibrate?.(10);
      } catch {
        // Ignore on devices without vibration API
      }
      aimSpotlight(clientX, clientY, true);
    };

    const onTouchStart = (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      lastClientX = t.clientX;
      lastClientY = t.clientY;
      mode = 'pending';
      clearHold();

      holdTimer = setTimeout(() => {
        if (mode === 'pending') {
          beginScanning(lastClientX, lastClientY);
        }
      }, 130);
    };

    const onTouchMove = (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const t = e.touches[0];
      lastClientX = t.clientX;
      lastClientY = t.clientY;
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (mode === 'pending') {
        // Vertical drag before hold threshold -> let the user scroll the page naturally
        if (Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx) * 1.15) {
          clearHold();
          mode = 'scrolling';
          return;
        }
        // Horizontal drag across the portrait -> enter live thumb-scanner immediately
        if (Math.abs(dx) > 9) {
          clearHold();
          beginScanning(t.clientX, t.clientY);
          e.preventDefault();
          return;
        }
      }

      if (mode === 'scanning') {
        // Lock page scroll ONLY while actively scanning with thumb on the portrait
        e.preventDefault();
        aimSpotlight(t.clientX, t.clientY, false);
      }
    };

    const onTouchEnd = () => {
      clearHold();
      if (mode === 'pending') {
        // Quick clean tap -> toggle full locked Cyber-Tech Suit from tap point
        lastTouchHandledRef.current = Date.now();
        const rect = el.getBoundingClientRect();
        const next = !suitLockedRef.current;
        suitLockedRef.current = next;
        setSuitLocked(next);
        setIsTouch(true);
        try {
          navigator.vibrate?.(14);
        } catch {
          // Ignore
        }
        const tx = Math.max(0, Math.min(rect.width, lastClientX - rect.left));
        const ty = Math.max(0, Math.min(rect.height, lastClientY - rect.top));
        const s = animRef.current;
        s.cx = tx;
        s.cy = ty;
        s.tx = tx;
        s.ty = ty;
        s.vx = 0;
        s.vy = 0;
        s.tr = next ? Math.hypot(rect.width, rect.height) * 1.15 : 0;
        el.__kickReveal?.();
      } else if (mode === 'scanning') {
        lastTouchHandledRef.current = Date.now();
        setIsTouchScanning(false);
        const s = animRef.current;
        if (!suitLockedRef.current) {
          s.tr = 0;
        }
        s.tpx = 0;
        s.tpy = 0;
        el.__kickReveal?.();
      }
      mode = 'idle';
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      clearHold();
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [prefersReduced]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced) return;

    const s = animRef.current;

    const tick = () => {
      const dx = s.tx - s.cx;
      const dy = s.ty - s.cy;
      s.vx = (s.vx + dx * 0.14) * 0.68;
      s.vy = (s.vy + dy * 0.14) * 0.68;
      s.cx += s.vx;
      s.cy += s.vy;

      // Slightly snappier expand when locking full suit, silky glide on hover
      const rEase = suitLockedRef.current ? 0.11 : 0.15;
      s.cr += (s.tr - s.cr) * rEase;
      s.px += (s.tpx - s.px) * 0.1;
      s.py += (s.tpy - s.py) * 0.1;

      el.style.setProperty('--rx', `${s.cx.toFixed(1)}px`);
      el.style.setProperty('--ry', `${s.cy.toFixed(1)}px`);
      el.style.setProperty('--rr', `${s.cr.toFixed(1)}px`);
      el.style.setProperty('--px', `${s.px.toFixed(2)}px`);
      el.style.setProperty('--py', `${s.py.toFixed(2)}px`);

      if (coordRef.current) {
        coordRef.current.textContent = `${Math.round(s.cx)
          .toString()
          .padStart(3, '0')} · ${Math.round(s.cy).toString().padStart(3, '0')}`;
      }

      const settled =
        Math.abs(dx) < 0.2 &&
        Math.abs(dy) < 0.2 &&
        Math.abs(s.vx) < 0.12 &&
        Math.abs(s.vy) < 0.12 &&
        Math.abs(s.tr - s.cr) < 0.25 &&
        Math.abs(s.tpx - s.px) < 0.08 &&
        Math.abs(s.tpy - s.py) < 0.08;

      if (!settled) {
        s.raf = requestAnimationFrame(tick);
      } else {
        s.raf = null;
      }
    };

    const kick = () => {
      if (!s.raf) {
        s.raf = requestAnimationFrame(tick);
      }
    };

    el.__kickReveal = kick;

    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = null;
    };
  }, [prefersReduced]);

  const updatePointerTarget = (e, snapOrigin = false) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    const s = animRef.current;

    if (snapOrigin) {
      s.cx = x;
      s.cy = y;
      s.vx = 0;
      s.vy = 0;
    }
    s.tx = x;
    s.ty = y;
    s.tr = suitLockedRef.current
      ? Math.hypot(rect.width, rect.height) * 1.15
      : Math.max(150, rect.width * 0.42);
    s.tpx = -nx * 6;
    s.tpy = -ny * 6;
    el.__kickReveal?.();
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'touch' || isTouch || prefersReduced) return;
    setIsHovering(true);
    updatePointerTarget(e, !suitLockedRef.current);
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch' || isTouch || prefersReduced) return;
    updatePointerTarget(e, false);
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType === 'touch' || isTouch || prefersReduced) return;
    const el = stageRef.current;
    if (!el) return;
    const s = animRef.current;
    if (!suitLockedRef.current) {
      s.tr = 0;
    }
    s.tpx = 0;
    s.tpy = 0;
    setIsHovering(false);
    el.__kickReveal?.();
  };

  const handleSuitToggle = (e) => {
    // Prevent duplicate toggle when touchend already handled the tap
    if (Date.now() - lastTouchHandledRef.current < 450) return;
    const el = stageRef.current;
    const next = !suitLocked;
    setSuitLocked(next);
    suitLockedRef.current = next;
    if (el && !prefersReduced) {
      const rect = el.getBoundingClientRect();
      if (e && typeof e.clientX === 'number' && e.clientX > 0) {
        animRef.current.tx = e.clientX - rect.left;
        animRef.current.ty = e.clientY - rect.top;
      } else {
        animRef.current.tx = rect.width * 0.5;
        animRef.current.ty = rect.height * 0.46;
      }
      animRef.current.tr = next
        ? Math.hypot(rect.width, rect.height) * 1.15
        : isTouch
          ? 0
          : Math.max(150, rect.width * 0.42);
      el.__kickReveal?.();
    }
  };

  const hasCustomRevealImage = Boolean(profile.about?.revealImage);
  const showStaticReveal = prefersReduced && suitLocked;

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : {
              opacity: 0,
              y: 26,
              clipPath: 'inset(10% 0% 0% 0% round 26px)',
            }
      }
      animate={
        sectionInView
          ? {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0% round 26px)',
            }
          : undefined
      }
      transition={{ duration: 0.9, ease: LUX_EASE }}
      className="relative mx-auto w-full max-w-[350px] sm:max-w-[380px] lg:mx-0 lg:max-w-none"
    >
      <div
        ref={stageRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleSuitToggle}
        role="button"
        tabIndex={0}
        aria-pressed={suitLocked}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSuitToggle();
          }
        }}
        aria-label="Interactive portrait of Judiel Vincent C. Alcaria — hover to reveal Cyber-Tech Suit or click to toggle full suit"
        style={{
          '--rx': '50%',
          '--ry': '46%',
          '--rr': showStaticReveal ? '760px' : '0px',
          '--px': '0px',
          '--py': '0px',
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          boxShadow: 'var(--shadow-card)',
        }}
        className="group relative aspect-[4/5] w-full max-h-[460px] cursor-pointer overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] select-none lg:h-[clamp(440px,66svh,530px)] lg:max-h-none lg:w-auto lg:max-w-full"
      >
        {/* LAYER 1: BASE PORTRAIT */}
        <div
          className="absolute inset-0"
          style={{ background: 'var(--portrait-bg)' }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 400 500"
            style={{
              transform: 'translate3d(var(--px), var(--py), 0) scale(1.04)',
            }}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-50 will-change-transform"
          >
            <circle
              cx="200"
              cy="205"
              r="142"
              fill="none"
              stroke="var(--portrait-geo)"
              strokeWidth="1"
              strokeDasharray="4 7"
            />
            <circle
              cx="200"
              cy="205"
              r="98"
              fill="none"
              stroke="var(--portrait-geo)"
              strokeWidth="1"
            />
            <line
              x1="28"
              y1="205"
              x2="372"
              y2="205"
              stroke="var(--portrait-geo)"
              strokeWidth="0.8"
            />
            <line
              x1="200"
              y1="30"
              x2="200"
              y2="470"
              stroke="var(--portrait-geo)"
              strokeWidth="0.8"
            />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'var(--portrait-rim)' }}
          />

          {!imgError ? (
            <motion.img
              src={profile.profileImage}
              alt={profile.fullName}
              decoding="async"
              draggable={false}
              onError={() => setImgError(true)}
              initial={prefersReduced ? { scale: 1 } : { scale: 1.07 }}
              animate={sectionInView ? { scale: 1 } : undefined}
              transition={{ duration: 1.15, ease: LUX_EASE }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[94%] w-full object-contain object-bottom will-change-transform"
              style={{ filter: 'saturate(0.86) contrast(1.03)' }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-display text-3xl font-extrabold text-[var(--text-primary)]">
                {profile.brandName}
              </span>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0c0e12]/80 via-[#0c0e12]/28 to-transparent"
          />
        </div>

        {/* LAYER 2: PIXEL-ALIGNED STEEL COBALT CYBER-TECH SUIT REVEAL */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle var(--rr) at var(--rx) var(--ry), #000 0%, #000 66%, rgba(0,0,0,0.48) 84%, transparent 100%)',
            maskImage:
              'radial-gradient(circle var(--rr) at var(--rx) var(--ry), #000 0%, #000 66%, rgba(0,0,0,0.48) 84%, transparent 100%)',
          }}
        >
          {/* Matched deep obsidian-cobalt studio backdrop extending seamlessly to 4:5 edges */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, #182739 0%, #0e1723 56%, #090e16 100%)',
            }}
          />

          {/* Subtle parallax energy grid behind the suit */}
          <svg
            viewBox="0 0 400 500"
            style={{
              transform: 'translate3d(var(--px), var(--py), 0) scale(1.04)',
            }}
            className="absolute inset-0 h-full w-full opacity-35 will-change-transform"
          >
            <defs>
              <pattern
                id="about-xray-grid"
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="rgba(104, 164, 223, 0.22)"
                  strokeWidth="0.65"
                />
              </pattern>
            </defs>
            <rect width="400" height="500" fill="url(#about-xray-grid)" />
          </svg>

          {/* Pixel-aligned Cyber-Tech Suit Portrait with soft outer edge melt */}
          {!imgError && (
            <img
              src={hasCustomRevealImage ? profile.about.revealImage : profile.profileImage}
              alt=""
              decoding="async"
              draggable={false}
              className="absolute inset-x-0 bottom-0 h-[94%] w-full object-contain object-bottom"
              style={
                hasCustomRevealImage
                  ? {
                      WebkitMaskImage:
                        'linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%)',
                      maskImage:
                        'linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%)',
                    }
                  : {
                      filter:
                        'saturate(1.2) contrast(1.08) drop-shadow(0 0 24px rgba(104, 164, 223, 0.45))',
                    }
              }
            />
          )}

          {/* Subtle bottom vignette matching Layer 1 so the glass identity card stays crisp */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080b10]/85 via-[#080b10]/30 to-transparent" />
        </div>

        {/* One-time subtle arrival light sweep */}
        {!prefersReduced && sectionInView && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-130%', opacity: 0 }}
            animate={{ x: '160%', opacity: [0, 0.55, 0] }}
            transition={{ duration: 1.35, delay: 0.45, ease: LUX_EASE }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(104,164,223,0.22) 50%, transparent 100%)',
            }}
          />
        )}

        {/* Dual-Ring Fresnel Lens Reticle (visible on desktop hover OR mobile thumb-scan) */}
        {!prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-[#68A4DF]/55 transition-opacity duration-200"
            style={{
              left: 'var(--rx)',
              top: 'var(--ry)',
              width: 'calc(var(--rr) * 1.46)',
              height: 'calc(var(--rr) * 1.46)',
              transform: 'translate(-50%, -50%)',
              opacity: (isHovering || isTouchScanning) && !suitLocked ? 0.85 : 0,
              boxShadow:
                '0 0 28px rgba(104, 164, 223, 0.28), inset 0 0 20px rgba(104, 164, 223, 0.14)',
            }}
          >
            <div className="absolute inset-2.5 rounded-full border border-dashed border-[#8CC0F0]/35" />
          </div>
        )}

        {/* Top Bar inside Portrait */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.35, ease: LUX_EASE }}
          className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12151a]/78 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.04em] text-[#E6ECF5] backdrop-blur-md">
            <ScanEye
              className={`h-3 w-3 text-[#68A4DF] transition-transform duration-300 ${
                isHovering || isTouchScanning || suitLocked ? 'scale-110' : ''
              }`}
              aria-hidden="true"
            />
            <span>
              {isTouchScanning
                ? 'Scanning suit…'
                : suitLocked
                  ? isTouch
                    ? 'Suit active · Tap to reset'
                    : 'Suit locked · Click to reset'
                  : isTouch
                    ? 'Hold & glide · Tap to lock'
                    : isHovering
                      ? 'Click to lock suit'
                      : 'Hover to reveal'}
            </span>
          </div>

          <span
            ref={coordRef}
            className={`rounded-full border border-white/12 bg-[#12151a]/70 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.06em] text-[#9BB7D6] backdrop-blur-md transition-opacity duration-200 ${
              (isHovering || isTouchScanning) && !suitLocked
                ? 'opacity-100'
                : 'opacity-0'
            }`}
          >
            000 · 000
          </span>
        </motion.div>

        {/* Bottom Glass Identity Bar */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.3, ease: LUX_EASE }}
          className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-2.5 rounded-2xl border border-white/12 bg-[#12151a]/80 px-4 py-3 text-white backdrop-blur-md"
        >
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold tracking-[-0.01em] text-white">
              {profile.fullName}
            </p>
            <p className="mt-0.5 flex items-center gap-1 font-mono text-[10.5px] text-[#C6D0DF]">
              <MapPin className="h-3 w-3 shrink-0 text-[#68A4DF]" aria-hidden="true" />
              <span className="truncate">{profile.location}</span>
            </p>
          </div>
          {localTime && (
            <div className="shrink-0 rounded-lg border border-white/12 bg-white/8 px-2.5 py-1 text-right">
              <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#98A6BC]">
                PHT
              </p>
              <p className="font-mono text-[10.5px] font-semibold text-white">
                {localTime}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(true);
  // Bidirectional scroll reveal: replays scrolling down OR back up (safe 5% threshold on mobile)
  const sectionInView = useInView(sectionRef, {
    once: false,
    amount: isDesktop ? 0.18 : 0.05,
  });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.01,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Desktop-only subtle depth parallax (disabled on touch/mobile to prevent address-bar jitter)
  const portraitParallaxY = useTransform(smoothScroll, [0, 0.28, 0.72, 1], [28, 0, 0, -28]);
  const copyParallaxY = useTransform(smoothScroll, [0, 0.28, 0.72, 1], [14, 0, 0, -14]);
  const localTime = useManilaTime();
  const about = profile.about;
  const headlineLines = about.headlineLines || [about.headline];
  const highlights = about.highlights || [];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    smoothScrollToId(id, 76);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[var(--bg-clean)] py-16 sm:py-20 lg:flex lg:min-h-[calc(100svh-76px)] lg:max-h-[860px] lg:items-center lg:py-10"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* LEFT COLUMN: Big Interactive Portrait Stage (desktop scroll depth, rock-solid on mobile) */}
          <motion.div
            style={prefersReduced || !isDesktop ? undefined : { y: portraitParallaxY }}
            className="flex justify-center lg:col-span-5 lg:justify-start"
          >
            <AboutPortraitStage
              localTime={localTime}
              sectionInView={sectionInView}
            />
          </motion.div>

          {/* RIGHT COLUMN: Spacious Editorial Narrative & Open Spec Row */}
          <motion.div
            style={prefersReduced || !isDesktop ? undefined : { y: copyParallaxY }}
            className="lg:col-span-7"
          >
            {/* 1. Minimal Eyebrow */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={
                sectionInView
                  ? { opacity: 1, y: 0 }
                  : prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.25, y: 10 }
              }
              transition={{ duration: isDesktop ? 0.55 : 0.32, delay: isDesktop ? 0.06 : 0, ease: LUX_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
                aria-hidden="true"
              />
              <span>{about.eyebrow}</span>
            </motion.div>

            {/* 2. Masked Line-by-Line Editorial Headline */}
            <h2 className="mt-3.5 font-display text-[1.9rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2.35rem] lg:text-[2.5rem] xl:text-[2.75rem]">
              {headlineLines.map((line, idx) => (
                <span key={idx} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={
                      prefersReduced
                        ? { y: 0, opacity: 1 }
                        : { y: '108%', opacity: 0.001 }
                    }
                    animate={
                      sectionInView
                        ? { y: '0%', opacity: 1 }
                        : prefersReduced
                          ? { y: 0, opacity: 1 }
                          : { y: '35%', opacity: 0.25 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: sectionInView ? 0.1 + idx * 0.09 : 0,
                      ease: LUX_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>

            {/* 3. Breathable 2-Paragraph Story */}
            <div className="mt-6 max-w-[58ch] space-y-4 text-[15px] leading-[1.72] text-[var(--text-secondary)]">
              {about.paragraphs.map((text, idx) => (
                <motion.p
                  key={idx}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14 }
                  }
                  animate={
                    sectionInView
                      ? { opacity: 1, y: 0 }
                      : prefersReduced
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0.2, y: 12 }
                  }
                  transition={{
                    duration: 0.68,
                    delay: sectionInView ? 0.2 + idx * 0.09 : 0,
                    ease: LUX_EASE,
                  }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* 4. Architectural Hairline Divider */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              animate={
                sectionInView
                  ? { scaleX: 1 }
                  : prefersReduced
                    ? { scaleX: 1 }
                    : { scaleX: 0.15 }
              }
              transition={{
                duration: 0.78,
                delay: sectionInView ? 0.3 : 0,
                ease: LUX_EASE,
              }}
              className="my-7 h-px w-full origin-left bg-gradient-to-r from-[var(--signal-accent)]/50 via-[var(--border)] to-transparent"
            />

            {/* 5. Open 3-Column Editorial Spec Row (Zero stacked card clutter) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
              {highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }
                  }
                  animate={
                    sectionInView
                      ? { opacity: 1, y: 0 }
                      : prefersReduced
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0.2, y: 12 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: sectionInView ? 0.34 + idx * 0.07 : 0,
                    ease: LUX_EASE,
                  }}
                  className="min-w-0"
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--signal-accent)]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-[15px] font-bold text-[var(--text-primary)]">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-[1.5] text-[var(--text-muted)]">
                    {item.sub}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* 6. Clean Bottom Action Strip */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={sectionInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.62, delay: 0.66, ease: LUX_EASE }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <a
                href="#skills"
                onClick={(e) => scrollToSection(e, 'skills')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
              >
                <span>Explore Skills &amp; Stack</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-55" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                </span>
                <span>Open to dev collaborations &amp; opportunities</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
