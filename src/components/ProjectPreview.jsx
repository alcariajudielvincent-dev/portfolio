import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

const slideVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? '24%' : '-24%',
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    x: dir >= 0 ? '-20%' : '20%',
    opacity: 0,
    scale: 0.97,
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
  const [failedSrcs, setFailedSrcs] = useState(() => new Set());
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Build normalized slides list from `screenshots[]`, or fallback to `desktopImage` / `mobileImage`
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

  const slides = rawSlides.filter((s) => s?.src && !failedSrcs.has(s.src));
  const safeIdx = slides.length > 0 ? activeIdx % slides.length : 0;
  const activeSlide = slides[safeIdx];
  const hasMultiple = slides.length > 1;

  const markFailed = (src) => {
    setFailedSrcs((prev) => {
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  const stepSlide = useCallback(
    (delta) => {
      if (slides.length <= 1) return;
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIdx((prev) => (prev + delta + slides.length) % slides.length);
    },
    [slides.length]
  );

  const jumpToSlide = (targetIdx) => {
    if (targetIdx === safeIdx) return;
    setDirection(targetIdx > safeIdx ? 1 : -1);
    setActiveIdx(targetIdx);
  };

  // Preload next & previous slide images so carousel transitions are instant with zero blank frame
  useEffect(() => {
    if (!hasMultiple || typeof window === 'undefined') return;
    const nextSlide = slides[(safeIdx + 1) % slides.length];
    const prevSlide = slides[(safeIdx - 1 + slides.length) % slides.length];
    [nextSlide, prevSlide].forEach((s) => {
      if (s?.src) {
        const preload = new window.Image();
        preload.src = s.src;
      }
    });
  }, [hasMultiple, safeIdx, slides]);

  // Gentle auto-advance on cards when multiple screens are present (pauses on hover)
  useEffect(() => {
    if (!autoPlay || !hasMultiple || isPaused || prefersReduced) return;
    const id = setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 3600);
    return () => clearInterval(id);
  }, [autoPlay, hasMultiple, isPaused, prefersReduced, slides.length]);

  // Keyboard Left/Right navigation inside the expanded Case Study Modal
  useEffect(() => {
    if (!expanded || !hasMultiple) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSlide(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded, hasMultiple, stepSlide]);

  // Mode 1: Real Screenshots / Animated Multi-Screen Carousel
  if (activeSlide) {
    const isMobileSlide = activeSlide.device === 'mobile';

    return (
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-2.5 sm:p-3 ${
          expanded ? '' : 'aspect-[16/10] lg:aspect-[16/9.4] [@media(min-height:800px)]:aspect-[16/10]'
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

        {/* Animated Slide Stage */}
        <div
          className={`relative z-10 my-auto flex w-full items-center justify-center overflow-hidden ${
            expanded ? 'min-h-[220px] sm:min-h-[290px]' : ''
          }`}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={activeSlide.id || activeSlide.src}
              custom={direction}
              variants={prefersReduced ? undefined : slideVariants}
              initial={prefersReduced ? { opacity: 0 } : 'enter'}
              animate={prefersReduced ? { opacity: 1 } : 'center'}
              exit={prefersReduced ? { opacity: 0 } : 'exit'}
              transition={
                prefersReduced
                  ? { duration: 0.12 }
                  : {
                      x: { type: 'spring', stiffness: 310, damping: 30 },
                      opacity: { duration: 0.24, ease },
                      scale: { duration: 0.28, ease },
                    }
              }
              className="flex w-full items-center justify-center"
            >
              {isMobileSlide ? (
                /* Sleek Mobile Phone Bezel Slide */
                <div
                  className={`overflow-hidden rounded-[22px] border-[4px] border-[#18191d] bg-[#18191d] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.48)] ${
                    expanded ? 'w-[205px] sm:w-[225px]' : 'w-[106px] sm:w-[116px]'
                  }`}
                >
                  <div className="flex justify-center bg-[#18191d] py-1" aria-hidden="true">
                    <span className="h-0.5 w-7 rounded-full bg-white/25" />
                  </div>
                  <img
                    src={activeSlide.src}
                    alt={`${title} — ${activeSlide.label}`}
                    loading="lazy"
                    decoding="async"
                    onError={() => markFailed(activeSlide.src)}
                    className="block aspect-[9/17] w-full bg-white object-cover object-top"
                  />
                </div>
              ) : (
                /* Sleek Desktop Browser Window Frame Slide */
                <div
                  className={`w-full overflow-hidden rounded-lg border border-black/15 bg-white shadow-[0_12px_28px_-12px_rgba(0,0,0,0.38)] transition-transform duration-500 ${
                    expanded ? '' : 'group-hover:-translate-y-0.5'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-between border-b border-black/10 bg-[#f4f5f7] px-2.5 py-1"
                  >
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
                    </div>
                    <span className="max-w-[70%] truncate rounded bg-black/[0.06] px-2 py-0.5 font-mono text-[8.5px] text-[#4b5563]">
                      {previewUrlLabel || title}
                      {activeSlide.label ? ` · ${activeSlide.label}` : ''}
                    </span>
                    <span className="w-6" />
                  </div>

                  <img
                    src={activeSlide.src}
                    alt={`${title} — ${activeSlide.label || 'Preview'}`}
                    loading="lazy"
                    decoding="async"
                    onError={() => markFailed(activeSlide.src)}
                    className="block h-auto w-full"
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Glass Prev / Next Carousel Arrows (shown when 2+ screens exist) */}
          {hasMultiple && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  stepSlide(-1);
                }}
                className="absolute left-1.5 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-black/75 active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  stepSlide(1);
                }}
                className="absolute right-1.5 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-black/75 active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Caption + Interactive Slide Dots */}
        <div className="relative z-10 mt-2 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
          <span className="truncate">
            {activeSlide.label
              ? `${activeSlide.label} · ${isMobileSlide ? 'Mobile' : 'Desktop'}`
              : 'Live App Preview'}
          </span>

          {hasMultiple ? (
            <div className="flex shrink-0 items-center gap-1.5">
              {slides.map((slide, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={slide.id || slide.src}
                    type="button"
                    aria-label={`View ${slide.label || `screen ${idx + 1}`}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={(e) => {
                      e.stopPropagation();
                      jumpToSlide(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-250 ${
                      active
                        ? 'w-4 bg-[var(--signal-accent)]'
                        : 'w-1.5 bg-[var(--text-muted)]/40 hover:bg-[var(--text-muted)]'
                    }`}
                  />
                );
              })}
            </div>
          ) : (
            <span className="shrink-0">{previewUrlLabel || 'Live Build'}</span>
          )}
        </div>

        {/* Expanded Modal Quick Screen Tabs (shown when 2+ screens exist inside CaseStudyDrawer) */}
        {expanded && hasMultiple && (
          <div className="relative z-10 mt-2.5 flex flex-wrap items-center justify-center gap-1.5 border-t border-[var(--border)]/70 pt-2.5">
            {slides.map((slide, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={slide.id || slide.src}
                  type="button"
                  onClick={() => jumpToSlide(idx)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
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
  if (image && !failedSrcs.has(image)) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
        <img
          src={image}
          alt={title ? `${title} preview` : 'Project preview'}
          loading="lazy"
          decoding="async"
          onError={() => markFailed(image)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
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
            : 'aspect-[16/10] lg:aspect-[16/9.4] [@media(min-height:800px)]:aspect-[16/10]'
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

        <div className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-0.5">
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
