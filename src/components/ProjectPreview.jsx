import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

const ease = [0.22, 1, 0.36, 1];

const slideVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? '16%' : '-16%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir >= 0 ? '-12%' : '12%',
    opacity: 0,
  }),
};

export default function ProjectPreview({
  type = 'default',
  image = '',
  desktopImage = '',
  mobileImage = '',
  screenshots = [],
  previewUrlLabel = '',
  title = '',
  expanded = false,
  autoPlay = false,
}) {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Per-slide load/retry state — NEVER removes slides or collapses the carousel on a transient mobile error
  const [loadedSrcs, setLoadedSrcs] = useState(() => new Set());
  const [retryCounts, setRetryCounts] = useState({});
  const [errorSrcs, setErrorSrcs] = useState(() => new Set());
  const [singleImgFailed, setSingleImgFailed] = useState(false);

  const manualPauseTimerRef = useRef(null);
  const touchStartRef = useRef(null);
  const swipedRef = useRef(false);

  // Build normalized slides list with safe `import.meta.env.BASE_URL` resolution
  const slides = useMemo(() => {
    const rawSlides =
      screenshots?.length > 0
        ? screenshots
        : [
            ...(desktopImage
              ? [{ id: 'desktop', label: 'Desktop', src: desktopImage, device: 'desktop' }]
              : []),
            ...(mobileImage
              ? [{ id: 'mobile', label: 'Mobile', src: mobileImage, device: 'mobile' }]
              : []),
          ];

    return rawSlides
      .filter((s) => Boolean(s?.src))
      .map((s) => ({
        ...s,
        resolvedSrc: resolveAssetUrl(s.src),
      }));
  }, [screenshots, desktopImage, mobileImage]);

  const safeIdx = slides.length > 0 ? activeIdx % slides.length : 0;
  const activeSlide = slides[safeIdx];
  const hasMultiple = slides.length > 1;

  // Pause auto-play briefly after any manual tap or swipe so it never fights the user's thumb
  const pauseBrieflyAfterInteract = useCallback(() => {
    setIsPaused(true);
    if (manualPauseTimerRef.current) clearTimeout(manualPauseTimerRef.current);
    manualPauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 6500);
  }, []);

  useEffect(() => {
    return () => {
      if (manualPauseTimerRef.current) clearTimeout(manualPauseTimerRef.current);
    };
  }, []);

  const stepSlide = useCallback(
    (delta, isManual = false) => {
      if (slides.length <= 1) return;
      if (isManual) pauseBrieflyAfterInteract();
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIdx((prev) => (prev + delta + slides.length) % slides.length);
    },
    [slides.length, pauseBrieflyAfterInteract]
  );

  const jumpToSlide = (targetIdx) => {
    if (targetIdx === safeIdx) return;
    pauseBrieflyAfterInteract();
    setDirection(targetIdx > safeIdx ? 1 : -1);
    setActiveIdx(targetIdx);
  };

  // Preload ONLY the next slide (keeps iOS Safari memory lean instead of decoding all 10 PNGs at once)
  useEffect(() => {
    if (!hasMultiple || typeof window === 'undefined') return;
    const nextSlide = slides[(safeIdx + 1) % slides.length];
    if (nextSlide?.resolvedSrc && !loadedSrcs.has(nextSlide.resolvedSrc)) {
      const preload = new window.Image();
      preload.decoding = 'async';
      preload.src = nextSlide.resolvedSrc;
    }
  }, [hasMultiple, safeIdx, slides, loadedSrcs]);

  // Gentle auto-advance on cards when multiple screens are present (pauses on hover/interact)
  useEffect(() => {
    if (!autoPlay || !hasMultiple || isPaused || prefersReduced) return;
    const id = setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => clearInterval(id);
  }, [autoPlay, hasMultiple, isPaused, prefersReduced, slides.length]);

  // Keyboard Left/Right navigation inside the expanded Case Study Modal
  useEffect(() => {
    if (!expanded || !hasMultiple) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSlide(1, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSlide(-1, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded, hasMultiple, stepSlide]);

  // Touch swipe handlers for effortless mobile carousel browsing (`touch-action: pan-y` keeps vertical scroll silky)
  const handleTouchStart = (e) => {
    if (!hasMultiple || !e.touches || e.touches.length !== 1) return;
    swipedRef.current = false;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!hasMultiple || !touchStartRef.current || !e.changedTouches?.[0]) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 34 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      swipedRef.current = true;
      stepSlide(dx < 0 ? 1 : -1, true);
    }
  };

  const handleSlideLoad = (baseSrc) => {
    setLoadedSrcs((prev) => {
      if (prev.has(baseSrc)) return prev;
      const next = new Set(prev);
      next.add(baseSrc);
      return next;
    });
    setErrorSrcs((prev) => {
      if (!prev.has(baseSrc)) return prev;
      const next = new Set(prev);
      next.delete(baseSrc);
      return next;
    });
  };

  const handleSlideError = (baseSrc) => {
    const attempts = retryCounts[baseSrc] || 0;
    if (attempts < 1) {
      // Automatic silent retry once for transient mobile / Safari decode aborts
      setRetryCounts((prev) => ({ ...prev, [baseSrc]: attempts + 1 }));
      return;
    }
    setErrorSrcs((prev) => {
      const next = new Set(prev);
      next.add(baseSrc);
      return next;
    });
  };

  const handleManualRetry = (e, baseSrc) => {
    e.stopPropagation();
    setErrorSrcs((prev) => {
      const next = new Set(prev);
      next.delete(baseSrc);
      return next;
    });
    setRetryCounts((prev) => ({ ...prev, [baseSrc]: (prev[baseSrc] || 0) + 1 }));
  };

  // Mode 1: Real Screenshots / Animated Multi-Screen Carousel
  if (activeSlide) {
    const isMobileSlide = activeSlide.device === 'mobile';
    const baseSrc = activeSlide.resolvedSrc;
    const retryCount = retryCounts[baseSrc] || 0;
    const imgSrc =
      retryCount > 0
        ? `${baseSrc}${baseSrc.includes('?') ? '&' : '?'}retry=${retryCount}`
        : baseSrc;
    const isLoaded = loadedSrcs.has(baseSrc);
    const hasError = errorSrcs.has(baseSrc);

    return (
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => {
          if (swipedRef.current) {
            e.stopPropagation();
            swipedRef.current = false;
          }
        }}
        style={{ touchAction: 'pan-y' }}
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-2 sm:p-3 ${
          expanded
            ? ''
            : 'sm:aspect-[16/10] lg:aspect-[16/9.4] [@media(min-height:800px)]:aspect-[16/10]'
        }`}
      >
        {/* Subtle Steel Cobalt studio backlight behind device */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(104, 164, 223, 0.14), transparent 72%)',
          }}
        />

        {/* Locked-Aspect Slide Stage — full edge-to-edge view on every phone, tablet & desktop (0 horizontal cut!) */}
        <div
          className={`relative z-10 w-full overflow-hidden ${
            expanded
              ? 'aspect-[16/9.2] sm:aspect-[16/9]'
              : 'aspect-[16/9.4] sm:flex-1 sm:aspect-auto'
          }`}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={activeSlide.id || baseSrc}
              custom={direction}
              variants={prefersReduced ? undefined : slideVariants}
              initial={prefersReduced ? { opacity: 0 } : 'enter'}
              animate={prefersReduced ? { opacity: 1 } : 'center'}
              exit={prefersReduced ? { opacity: 0 } : 'exit'}
              transition={
                prefersReduced
                  ? { duration: 0.12 }
                  : {
                      x: { duration: 0.24, ease },
                      opacity: { duration: 0.2, ease },
                    }
              }
              className="absolute inset-0 flex items-center justify-center"
            >
              {isMobileSlide ? (
                /* Sleek Mobile Phone Bezel Slide */
                <div
                  className={`max-h-full overflow-hidden rounded-[22px] border-[4px] border-[#18191d] bg-[#18191d] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.48)] ${
                    expanded ? 'w-[185px] sm:w-[220px]' : 'h-full w-auto max-w-[116px]'
                  }`}
                >
                  <div className="flex justify-center bg-[#18191d] py-1" aria-hidden="true">
                    <span className="h-0.5 w-7 rounded-full bg-white/25" />
                  </div>
                  <div className="relative aspect-[9/17] w-full bg-[var(--surface)]">
                    {!isLoaded && !hasError && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 animate-pulse bg-[var(--surface-subtle)]"
                      />
                    )}
                    {hasError ? (
                      <button
                        type="button"
                        onClick={(e) => handleManualRetry(e, baseSrc)}
                        className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-2 text-center font-mono text-[10px] text-[var(--text-muted)]"
                      >
                        <RefreshCw className="h-3.5 w-3.5 text-[var(--signal-accent)]" />
                        <span>Tap to retry</span>
                      </button>
                    ) : (
                      <img
                        src={imgSrc}
                        alt={`${title} — ${activeSlide.label}`}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        onLoad={() => handleSlideLoad(baseSrc)}
                        onError={() => handleSlideError(baseSrc)}
                        className={`block h-full w-full bg-white object-cover object-top transition-opacity duration-200 ${
                          isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    )}
                  </div>
                </div>
              ) : (
                /* Sleek Desktop Browser Window Frame Slide — object-contain inside exact 1440/690 frame (zero left/right crop!) */
                <div
                  className={`flex max-h-full w-full flex-col overflow-hidden rounded-lg border border-black/15 bg-white shadow-[0_12px_28px_-12px_rgba(0,0,0,0.38)] transition-transform duration-300 ${
                    expanded ? '' : 'sm:group-hover:-translate-y-0.5'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center justify-between border-b border-black/10 bg-[#f4f5f7] px-2 py-1 sm:px-2.5"
                  >
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                    </div>
                    <span className="max-w-[72%] truncate rounded bg-black/[0.06] px-2 py-0.5 font-mono text-[8px] text-[#4b5563] sm:text-[8.5px]">
                      {previewUrlLabel || title}
                      {activeSlide.label ? ` · ${activeSlide.label}` : ''}
                    </span>
                    <span className="w-4 sm:w-6" />
                  </div>

                  <div className="relative aspect-[1440/690] w-full overflow-hidden bg-white">
                    {/* Subtle loading shimmer while image decodes */}
                    {!isLoaded && !hasError && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#e2e8f0] via-[#f8fafc] to-[#e2e8f0]"
                      />
                    )}

                    {hasError ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#16181d] p-4 text-center">
                        <p className="font-mono text-[11px] font-medium text-white/85">
                          {activeSlide.label || title} preview
                        </p>
                        <button
                          type="button"
                          onClick={(e) => handleManualRetry(e, baseSrc)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium text-white transition-colors hover:bg-white/20"
                        >
                          <RefreshCw className="h-3 w-3 text-[#68A4DF]" />
                          <span>Retry preview</span>
                        </button>
                      </div>
                    ) : (
                      <img
                        src={imgSrc}
                        alt={`${title} — ${activeSlide.label || 'Preview'}`}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        onLoad={() => handleSlideLoad(baseSrc)}
                        onError={() => handleSlideError(baseSrc)}
                        className={`block h-full w-full object-contain object-center transition-opacity duration-200 ${
                          isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Compact Thumb-Friendly Prev & Next Arrows (clear of screenshot content) */}
          {hasMultiple && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  stepSlide(-1, true);
                }}
                className="absolute left-1 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 touch-manipulation items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition-transform active:scale-95 sm:left-1.5 sm:h-8 sm:w-8 sm:bg-black/55 sm:backdrop-blur-sm sm:hover:scale-105 sm:hover:bg-black/80"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  stepSlide(1, true);
                }}
                className="absolute right-1 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 touch-manipulation items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition-transform active:scale-95 sm:right-1.5 sm:h-8 sm:w-8 sm:bg-black/55 sm:backdrop-blur-sm sm:hover:scale-105 sm:hover:bg-black/80"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Caption + Thumb-Friendly Slide Dots */}
        <div className="relative z-10 mt-2 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
          <span className="truncate">
            {activeSlide.label
              ? `${activeSlide.label} · ${safeIdx + 1}/${slides.length}`
              : 'Live App Preview'}
          </span>

          {hasMultiple ? (
            <div
              className="flex shrink-0 items-center gap-0.5"
              onClick={(e) => e.stopPropagation()}
            >
              {slides.map((slide, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={slide.id || slide.resolvedSrc}
                    type="button"
                    aria-label={`View ${slide.label || `screen ${idx + 1}`}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={(e) => {
                      e.stopPropagation();
                      jumpToSlide(idx);
                    }}
                    className="inline-flex touch-manipulation items-center justify-center px-0.5 py-2"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        active
                          ? 'w-4 bg-[var(--signal-accent)]'
                          : 'w-1.5 bg-[var(--text-muted)]/45 hover:bg-[var(--text-muted)]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="shrink-0">{previewUrlLabel || 'Live Build'}</span>
          )}
        </div>

        {/* Expanded Modal Quick Screen Tabs (smooth horizontal scroll on mobile, wrapped on desktop) */}
        {expanded && hasMultiple && (
          <div
            style={{ WebkitOverflowScrolling: 'touch' }}
            className="chip-scrollbar relative z-10 mt-2.5 flex items-center gap-1.5 overflow-x-auto overscroll-x-contain border-t border-[var(--border)]/70 pb-1 pt-2.5 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          >
            {slides.map((slide, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={slide.id || slide.resolvedSrc}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    jumpToSlide(idx);
                  }}
                  className={`min-h-[34px] shrink-0 touch-manipulation rounded-lg px-3 py-1.5 font-mono text-[10.5px] transition-colors ${
                    active
                      ? 'bg-[var(--accent)] font-semibold text-[var(--accent-text)]'
                      : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Mode 2: Legacy single image fallback
  const resolvedSingleImg = resolveAssetUrl(image);
  if (resolvedSingleImg && !singleImgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
        <img
          src={resolvedSingleImg}
          alt={title ? `${title} preview` : 'Project preview'}
          loading="lazy"
          decoding="async"
          onError={() => setSingleImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 sm:group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  // Mode 3: Confidential Internal App Conceptual Wireframe (Executive Enterprise Mockup)
  if (type === 'request-dashboard') {
    const rows = [
      { id: 'REQ-104', label: 'Access Request', status: 'Submitted', tone: 'cobalt' },
      { id: 'REQ-103', label: 'List Schema Update', status: 'In Review', tone: 'amber' },
      { id: 'REQ-102', label: 'Approval Flow', status: 'Approved', tone: 'emerald' },
      { id: 'REQ-101', label: 'Monthly Export', status: 'Exported', tone: 'muted' },
    ];

    const toneDot = {
      cobalt: 'bg-[#68A4DF]',
      amber: 'bg-[#E3B341]',
      emerald: 'bg-[#57B887]',
      muted: 'bg-[var(--text-muted)]',
    };

    return (
      <div
        aria-hidden="true"
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-2.5 sm:p-3 ${
          expanded
            ? 'min-h-[250px]'
            : 'aspect-[16/11] sm:aspect-[16/10] lg:aspect-[16/9.4] [@media(min-height:800px)]:aspect-[16/10]'
        }`}
      >
        {/* Subtle Steel Cobalt studio backlight matching BITTrack preview */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 50% 30%, rgba(104, 164, 223, 0.14), transparent 72%)',
          }}
        />

        <div className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)] transition-transform duration-500 sm:group-hover:-translate-y-0.5">
          {/* Mini App Chrome Bar */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-subtle)]/60 px-3 py-1.5">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]/45" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]/45" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]/45" />
              </div>
              <span className="font-mono text-[9.5px] font-semibold text-[var(--text-primary)]">
                Request Queue
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="hidden rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[8.5px] text-[var(--text-muted)] sm:inline-block">
                Role: Handler
              </span>
              <span className="rounded bg-[color-mix(in_srgb,var(--signal-accent)_16%,transparent)] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[var(--signal-accent)]">
                Export .xlsx
              </span>
            </div>
          </div>

          {/* Mini Queue Rows */}
          <div className="flex flex-1 flex-col justify-center divide-y divide-[var(--border)]/75">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-2 px-3 py-1.5 text-[10.5px]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 font-mono text-[9px] text-[var(--text-muted)]">
                    {row.id}
                  </span>
                  <span className="truncate font-medium text-[var(--text-primary)]">
                    {row.label}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)]/70 px-2 py-0.5 font-mono text-[8.5px] text-[var(--text-secondary)]">
                  <span className={`h-1.5 w-1.5 rounded-full ${toneDot[row.tone]}`} />
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
          <span>Conceptual Preview</span>
          <span>Power Apps · SharePoint</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]"
    >
      <span className="font-mono text-xs text-[var(--text-muted)]">Project Preview</span>
    </div>
  );
}
