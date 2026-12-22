import { useEffect, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, Cpu, Download, Mail, Move } from 'lucide-react';
import { profile } from '../data/profile';
import { smoothScrollToId } from '../utils/smoothScroll';
import InteractiveField from './InteractiveField';

function SocialIcon({ name, className = 'h-[18px] w-[18px]' }) {
  const base = {
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
  };

  if (name === 'facebook') {
    return (
      <svg {...base}>
        <path
          d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (name === 'instagram') {
    return (
      <svg {...base}>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  // github
  return (
    <svg {...base}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.5C6.75 2.5 2.5 6.82 2.5 12.16C2.5 16.43 5.22 20.04 9 21.32C9.48 21.41 9.65 21.11 9.65 20.85C9.65 20.62 9.64 19.98 9.64 19.14C6.99 19.72 6.44 17.85 6.44 17.85C6.01 16.73 5.38 16.43 5.38 16.43C4.52 15.83 5.45 15.84 5.45 15.84C6.4 15.91 6.91 16.84 6.91 16.84C7.76 18.32 9.14 17.89 9.69 17.64C9.78 17.01 10.02 16.58 10.3 16.34C8.19 16.1 5.97 15.27 5.97 11.57C5.97 10.52 6.34 9.66 6.95 8.99C6.85 8.75 6.53 7.76 7.04 6.43C7.04 6.43 7.84 6.17 9.66 7.42C10.42 7.21 11.23 7.1 12.04 7.1C12.85 7.1 13.66 7.21 14.42 7.42C16.24 6.17 17.04 6.43 17.04 6.43C17.55 7.76 17.23 8.75 17.13 8.99C17.74 9.66 18.11 10.52 18.11 11.57C18.11 15.28 15.89 16.1 13.77 16.33C14.12 16.64 14.43 17.23 14.43 18.15C14.43 19.46 14.42 20.52 14.42 20.85C14.42 21.11 14.59 21.42 15.08 21.32C18.85 20.04 21.57 16.43 21.57 12.16C21.57 6.82 17.29 2.5 12 2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function RoleTypewriter({ roles = [], prefersReduced = false }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(() => (roles[0] ? roles[0].length : 0));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced || !roles.length) return;
    const currentWord = roles[roleIdx % roles.length];

    let delay = isDeleting ? 34 : 62;
    if (!isDeleting && charCount === currentWord.length) {
      delay = 1650; // Comfortable pause while reading completed role
    } else if (isDeleting && charCount === 0) {
      delay = 260; // Clean beat before typing next role
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentWord.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [roles, roleIdx, charCount, isDeleting, prefersReduced]);

  if (!roles.length) return null;

  const displayed = prefersReduced
    ? roles.slice(0, 3).join(' · ')
    : roles[roleIdx % roles.length].slice(0, charCount);

  return (
    <div
      aria-live="polite"
      className="mt-4 flex min-h-[32px] items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:min-h-[34px] sm:text-xl"
    >
      <span
        aria-hidden="true"
        className="font-mono text-base font-semibold text-[var(--signal-accent)]"
      >
        //
      </span>
      <span>{displayed}</span>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="inline-block h-[1.15em] w-[2px] animate-pulse rounded-full bg-[var(--signal-accent)]"
        />
      )}
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.03 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease },
  },
};

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const prefersReduced = useReducedMotion();
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, {
    once: false,
    amount: 'some',
    margin: '-6% 0px -6% 0px',
  });
  const stageRef = useRef(null);
  const portraitRef = useRef(null);
  const holdTimerRef = useRef(null);
  const touchStateRef = useRef({
    active: false,
    grabbed: false,
    cancelledForScroll: false,
    startX: 0,
    startY: 0,
  });

  // Elastic physics drag coordinates (spring back to 0, 0 on release)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Smooth fine-pointer hover tilt coordinates (-1 to 1)
  const hoverX = useMotionValue(0);
  const hoverY = useMotionValue(0);
  const smoothHoverX = useSpring(hoverX, { stiffness: 220, damping: 24 });
  const smoothHoverY = useSpring(hoverY, { stiffness: 220, damping: 24 });

  // Combined 3D tilt driven by both hover & elastic drag
  const rotateY = useTransform([dragX, smoothHoverX], ([dx, hx]) =>
    prefersReduced ? 0 : dx * 0.14 + hx * 9
  );
  const rotateX = useTransform([dragY, smoothHoverY], ([dy, hy]) =>
    prefersReduced ? 0 : -dy * 0.14 - hy * 9
  );

  // Counter-parallax for the outer CompTech orbital ring & inner backdrop
  const ringX = useTransform(dragX, (v) => -v * 0.22);
  const ringY = useTransform(dragY, (v) => -v * 0.22);
  const innerBgX = useTransform([dragX, smoothHoverX], ([dx, hx]) => -dx * 0.12 - hx * 10);
  const innerBgY = useTransform([dragY, smoothHoverY], ([dy, hy]) => -dy * 0.12 - hy * 10);
  const subjectX = useTransform([dragX, smoothHoverX], ([dx, hx]) => dx * 0.05 + hx * 5);
  const subjectY = useTransform([dragY, smoothHoverY], ([dy, hy]) => dy * 0.05 + hy * 4);

  // Layered depth parallax for the floating Web Dev Intern pill
  const badgeX = useTransform([dragX, smoothHoverX], ([dx, hx]) => dx * 0.35 + hx * 6);
  const badgeY = useTransform([dragY, smoothHoverY], ([dy, hy]) => dy * 0.35 + hy * 6);

  // Moving diagonal satin glare across the portrait lens
  const glareX = useTransform([dragX, smoothHoverX], ([dx, hx]) => 50 + hx * 26 + dx * 0.25);
  const glareY = useTransform([dragY, smoothHoverY], ([dy, hy]) => 42 + hy * 26 + dy * 0.25);
  const glareBg = useMotionTemplate`radial-gradient(circle 160px at ${glareX}% ${glareY}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 44%, transparent 72%)`;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setIsFinePointer(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const handlePortraitMove = (event) => {
    if (!isFinePointer || prefersReduced || isDragging || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    hoverX.set(Math.max(-1, Math.min(1, nx)));
    hoverY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePortraitLeave = () => {
    setIsHovered(false);
    hoverX.set(0);
    hoverY.set(0);
  };

  const triggerRadarPulse = () => {
    if (prefersReduced) return;
    setPulseCount((c) => c + 1);
  };

  // Native Hold-and-Drag elastic physics for touch devices (150ms hold or horizontal pull grabs portrait;
  // quick vertical swipe scrolls the page smoothly without ever fighting normal scrolling!)
  useEffect(() => {
    const el = portraitRef.current;
    if (!el || isFinePointer || prefersReduced) return;

    const clearHoldTimer = () => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    };

    const engageGrab = () => {
      const ts = touchStateRef.current;
      if (!ts.active || ts.grabbed || ts.cancelledForScroll) return;
      ts.grabbed = true;
      setIsDragging(true);
      setPulseCount((c) => c + 1);
    };

    const onTouchStart = (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      clearHoldTimer();
      const t = e.touches[0];
      touchStateRef.current = {
        active: true,
        grabbed: false,
        cancelledForScroll: false,
        startX: t.clientX,
        startY: t.clientY,
      };
      // Holding for 150ms engages smooth elastic grab-and-drag
      holdTimerRef.current = setTimeout(engageGrab, 150);
    };

    const onTouchMove = (e) => {
      const ts = touchStateRef.current;
      if (!ts.active || !e.touches || e.touches.length !== 1) return;
      const t = e.touches[0];
      const rawDx = t.clientX - ts.startX;
      const rawDy = t.clientY - ts.startY;

      if (!ts.grabbed) {
        if (ts.cancelledForScroll) return;
        const absX = Math.abs(rawDx);
        const absY = Math.abs(rawDy);
        if (absY > 10 && absY > absX * 1.15) {
          // User is scrolling vertically -> release hold timer so page scrolls naturally
          ts.cancelledForScroll = true;
          clearHoldTimer();
          return;
        }
        if (absX > 10 && absX >= absY) {
          // Horizontal pull immediately engages elastic grab
          clearHoldTimer();
          engageGrab();
        } else {
          return;
        }
      }

      if (e.cancelable) e.preventDefault();
      // Smooth elastic rubber-band resistance (max ±76px stretch)
      const maxStretch = 76;
      const dampedX = maxStretch * Math.tanh((rawDx * 0.58) / maxStretch);
      const dampedY = maxStretch * Math.tanh((rawDy * 0.58) / maxStretch);
      dragX.set(dampedX);
      dragY.set(dampedY);
    };

    const endTouchDrag = () => {
      clearHoldTimer();
      const ts = touchStateRef.current;
      const wasGrabbed = ts.grabbed;
      ts.active = false;
      ts.grabbed = false;
      ts.cancelledForScroll = false;

      if (wasGrabbed) {
        setIsDragging(false);
        animate(dragX, 0, { type: 'spring', stiffness: 320, damping: 18 });
        animate(dragY, 0, { type: 'spring', stiffness: 320, damping: 18 });
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', endTouchDrag, { passive: true });
    el.addEventListener('touchcancel', endTouchDrag, { passive: true });

    return () => {
      clearHoldTimer();
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', endTouchDrag);
      el.removeEventListener('touchcancel', endTouchDrag);
    };
  }, [isFinePointer, prefersReduced, dragX, dragY]);

  const scrollTo = (event, id) => {
    event.preventDefault();
    smoothScrollToId(id, 76);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="bg-studio-tint relative flex items-center overflow-hidden pt-[76px] sm:pt-[84px] md:flex-1 md:pt-[76px]"
    >
      <InteractiveField focusRight />

      {/* Soft Text-Safe Readability Cushion so Hero typography stays razor-crisp over the animated PCB */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] md:hidden"
        style={{
          background:
            'radial-gradient(ellipse 92% 48% at 50% 26%, color-mix(in srgb, var(--bg-tint) 82%, transparent) 0%, color-mix(in srgb, var(--bg-tint) 42%, transparent) 58%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden md:block"
        style={{
          background:
            'radial-gradient(ellipse 56% 74% at 28% 50%, color-mix(in srgb, var(--bg-tint) 76%, transparent) 0%, color-mix(in srgb, var(--bg-tint) 30%, transparent) 62%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-7 sm:px-6 sm:py-10 md:py-6 lg:py-8">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Column (renders FIRST on mobile above the fold, replays cleanly when scrolling back up to Home) */}
          <motion.div
            variants={container}
            initial={prefersReduced ? 'visible' : 'hidden'}
            animate={prefersReduced || heroInView ? 'visible' : 'hidden'}
            className="text-left md:col-span-7"
          >
            {/* Subtle CompTech Identity Tag */}
            <motion.div
              variants={fadeUp}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-3.5 py-1 backdrop-blur-sm lg:mb-4 lg:py-1.5"
            >
              <Cpu className="h-3.5 w-3.5 text-[var(--signal-accent)]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.05em] text-[var(--text-secondary)]">
                BIT · COMPUTER TECHNOLOGY
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="font-display text-lg font-semibold tracking-[-0.01em] text-[var(--text-secondary)] sm:text-xl"
            >
              {profile.greeting}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              style={{ fontSize: 'clamp(2.35rem, 5.1vw, 4.25rem)' }}
              className="mt-1.5 font-display font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] sm:whitespace-nowrap lg:mt-2"
            >
              {profile.shortName}
            </motion.h1>

            {/* Typing & Backspacing Role Line */}
            <motion.div variants={fadeUp}>
              <RoleTypewriter
                roles={profile.heroRoles}
                prefersReduced={prefersReduced}
              />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-xl text-[15px] leading-[1.68] text-[var(--text-secondary)] sm:text-base lg:mt-4"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-5 flex flex-wrap items-center gap-3.5 lg:mt-7"
            >
              <a
                href="#works"
                onClick={(e) => scrollTo(e, 'works')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {profile.showResumeButton && profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
              )}

              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:text-[var(--accent)] active:scale-[0.98]"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Find Me Social Strip */}
            <motion.div
              variants={fadeUp}
              className="mt-5 flex max-w-md flex-wrap items-center gap-3.5 border-t border-[var(--border)]/65 pt-4 lg:mt-6 lg:pt-5"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Find me
              </span>
              <span
                aria-hidden="true"
                className="h-4 w-px bg-[var(--border)]"
              />
              <div className="flex items-center gap-2.5">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.96]"
                  >
                    <SocialIcon name="github" />
                  </a>
                )}

                {profile.facebookUrl && (
                  <a
                    href={profile.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.96]"
                  >
                    <SocialIcon name="facebook" />
                  </a>
                )}

                {profile.instagramUrl && (
                  <a
                    href={profile.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram (@judiel_alcaria)"
                    title="Instagram (@judiel_alcaria)"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.96]"
                  >
                    <SocialIcon name="instagram" />
                  </a>
                )}

                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label={`Email ${profile.email}`}
                    title={profile.email}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.96]"
                  >
                    <Mail className="h-[17px] w-[17px]" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Physics Portrait Medallion + CompTech Orbital Dial */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={
              prefersReduced || heroInView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -18, scale: 0.96 }
            }
            transition={{ duration: 0.58, delay: heroInView ? 0.1 : 0, ease }}
            className="flex justify-center md:col-span-5 md:justify-end"
          >
            <div
              ref={stageRef}
              onMouseMove={handlePortraitMove}
              onMouseEnter={() => isFinePointer && setIsHovered(true)}
              onMouseLeave={handlePortraitLeave}
              style={{ perspective: 950 }}
              className="relative flex items-center justify-center p-4 sm:p-5"
            >
              {/* Counter-Parallax CompTech Precision Telemetry Orbit */}
              <motion.div
                aria-hidden="true"
                style={{ x: ringX, y: ringY }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <motion.svg
                  viewBox="0 0 400 400"
                  fill="none"
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={
                    prefersReduced
                      ? undefined
                      : { duration: 48, repeat: Infinity, ease: 'linear' }
                  }
                  className="h-[calc(100%+6px)] w-[calc(100%+6px)] text-[var(--border)]"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="188"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="6 10"
                    opacity="0.85"
                  />
                  {/* Cardinal precision ticks */}
                  <line x1="200" y1="6" x2="200" y2="18" stroke="var(--signal-accent)" strokeWidth="2" strokeLinecap="round" />
                  <line x1="200" y1="382" x2="200" y2="394" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="6" y1="200" x2="18" y2="200" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="382" y1="200" x2="394" y2="200" stroke="var(--signal-accent)" strokeWidth="2" strokeLinecap="round" />
                  {/* Orbiting live telemetry node */}
                  <circle cx="200" cy="12" r="4" fill="var(--signal-accent)" />
                </motion.svg>
              </motion.div>

              {/* Expanding Click / Tap Radar Pulse Ring */}
              <AnimatePresence>
                {pulseCount > 0 && (
                  <motion.span
                    key={pulseCount}
                    aria-hidden="true"
                    initial={{ scale: 0.92, opacity: 0.65 }}
                    animate={{ scale: 1.24, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease }}
                    className="pointer-events-none absolute inset-4 rounded-full border-2 border-[var(--signal-accent)]"
                  />
                )}
              </AnimatePresence>

              {/* Elastic Draggable & 3D-Tiltable Portrait Disc (Desktop click-drag + Mobile hold-and-drag!) */}
              <motion.div
                ref={portraitRef}
                drag={isFinePointer && !prefersReduced}
                dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
                dragElastic={0.3}
                dragTransition={{ bounceStiffness: 320, bounceDamping: 18 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onDragStart={() => {
                  setIsDragging(true);
                  triggerRadarPulse();
                }}
                onDragEnd={() => {
                  setIsDragging(false);
                  hoverX.set(0);
                  hoverY.set(0);
                }}
                onClick={triggerRadarPulse}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  x: dragX,
                  y: dragY,
                  rotateX,
                  rotateY,
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                  boxShadow: isDragging
                    ? '0 26px 50px -14px rgba(0, 0, 0, 0.34)'
                    : 'var(--shadow-card-hover)',
                }}
                aria-label={`${profile.fullName} interactive portrait — ${
                  isFinePointer ? 'drag or hover to interact' : 'hold and drag to stretch'
                }`}
                className={`relative z-10 flex h-[clamp(208px,56vw,260px)] w-[clamp(208px,56vw,260px)] select-none items-center justify-center overflow-hidden rounded-full border-4 border-[var(--surface)] bg-[var(--surface)] ring-1 transition-[ring-color,border-color] duration-300 sm:h-[272px] sm:w-[272px] md:h-[290px] md:w-[290px] lg:h-[336px] lg:w-[336px] xl:h-[360px] xl:w-[360px] ${
                  isDragging
                    ? 'cursor-grabbing ring-2 ring-[var(--signal-accent)]'
                    : isFinePointer
                      ? 'cursor-grab ring-[var(--border)] hover:ring-[var(--signal-accent)]/70'
                      : 'cursor-grab ring-[var(--border)]'
                }`}
              >
                {/* Layer 1: Theme-Adaptive Architectural Steel Cobalt Studio Backdrop */}
                <div
                  aria-hidden="true"
                  style={{ background: 'var(--portrait-bg)' }}
                  className="pointer-events-none absolute inset-0"
                />

                {/* Layer 2: Counter-Parallax Subtle CompTech Silicon Geometry & Rim Halo */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: innerBgX, y: innerBgY }}
                  className="pointer-events-none absolute -inset-4 flex items-center justify-center"
                >
                  <div
                    style={{ background: 'var(--portrait-rim)' }}
                    className="absolute inset-0"
                  />
                  <svg
                    viewBox="0 0 360 360"
                    fill="none"
                    className="h-full w-full"
                    style={{ color: 'var(--portrait-geo)' }}
                  >
                    {/* Crisp architectural CompTech hexagon & precision arcs */}
                    <path
                      d="M180 58L282 117V235L180 294L78 235V117L180 58Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="180"
                      cy="176"
                      r="128"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 8"
                    />
                    <path
                      d="M66 132H112L126 118M294 220H248L234 234"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <circle cx="126" cy="118" r="2.6" fill="currentColor" />
                    <circle cx="234" cy="234" r="2.6" fill="currentColor" />
                  </svg>
                </motion.div>

                {/* Layer 3: Foreground Transparent Cutout Subject (Floats in 3D Depth) */}
                {!imageFailed && profile.profileImage ? (
                  <motion.img
                    src={profile.profileImage}
                    alt={profile.fullName}
                    draggable={false}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    style={{
                      x: subjectX,
                      y: subjectY,
                      filter: 'drop-shadow(0 12px 18px rgba(15, 23, 42, 0.24))',
                    }}
                    className={`pointer-events-none relative z-10 h-full w-full select-none object-cover object-[50%_12%] transition-transform duration-500 ${
                      isDragging
                        ? 'scale-[1.11]'
                        : isHovered
                          ? 'scale-[1.08]'
                          : 'scale-[1.05]'
                    }`}
                  />
                ) : (
                  <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div
                      style={{ boxShadow: 'var(--shadow-card)' }}
                      className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] sm:h-24 sm:w-24"
                    >
                      <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-xl">
                        DIEL<span className="text-[var(--accent)]">.</span>DEV
                      </span>
                    </div>
                    <p className="mt-3 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 px-3 py-1 font-mono text-[10px] text-[var(--text-muted)]">
                      Add /public/profile.jpg
                    </p>
                  </div>
                )}

                {/* Dynamic Diagonal Satin Light Sheen */}
                <motion.div
                  aria-hidden="true"
                  style={{
                    background: glareBg,
                    opacity: isHovered || isDragging ? 1 : 0,
                  }}
                  className="pointer-events-none absolute inset-0 z-20 rounded-full transition-opacity duration-200"
                />

                {/* Subtle Inner Rim Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 rounded-full ring-1 ring-inset ring-black/10 dark:ring-white/10"
                />
              </motion.div>

              {/* Floating Role Pill with Layered Parallax */}
              <motion.div
                style={{ x: badgeX, y: badgeY }}
                className="pointer-events-none absolute bottom-3 left-1 z-30 sm:bottom-5 sm:-left-3"
              >
                <motion.div
                  style={{ boxShadow: 'var(--shadow-card-hover)' }}
                  animate={
                    prefersReduced || isDragging ? { y: 0 } : { y: [-3, 3, -3] }
                  }
                  transition={
                    prefersReduced || isDragging
                      ? { duration: 0.2 }
                      : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-text)] sm:px-4 sm:py-2.5 sm:text-sm"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                  </span>
                  <span>{isDragging ? 'Elastic · Release' : profile.roleBadge}</span>
                </motion.div>
              </motion.div>

              {/* Interactive Hint Pill (Desktop hover OR subtle Mobile "HOLD & DRAG" badge) */}
              {!prefersReduced && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-2 right-1 z-30 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/92 px-2.5 py-1 font-mono text-[9.5px] font-medium text-[var(--text-muted)] shadow-sm transition-all duration-200 sm:top-3 sm:right-2 sm:text-[10px] sm:backdrop-blur-sm ${
                    isFinePointer
                      ? isHovered || isDragging
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-1 opacity-0'
                      : 'translate-y-0 opacity-90'
                  }`}
                >
                  <Move className="h-3 w-3 text-[var(--signal-accent)]" />
                  <span>
                    {isDragging
                      ? 'SNAP BACK'
                      : isFinePointer
                        ? 'DRAG ME'
                        : 'HOLD & DRAG'}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
