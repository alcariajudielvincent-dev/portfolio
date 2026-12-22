import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import ProjectPreview from './ProjectPreview';
import { TechLogo } from './TechLogos';

const LUX_EASE = [0.16, 1, 0.3, 1];

function ProjectCard({
  project,
  index,
  inView,
  prefersReduced,
  isDesktop,
  onSelectProject,
  scrollY,
}) {
  const cardRef = useRef(null);
  const indexNumber = String(index + 1).padStart(2, '0');
  const visibleTech = (project.tech || []).slice(0, 4);
  const extraTechCount = Math.max(0, (project.tech?.length || 0) - visibleTech.length);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || prefersReduced || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: isDesktop ? 22 : 12 }
      }
      animate={
        inView
          ? { opacity: 1, y: 0 }
          : prefersReduced
            ? { opacity: 1, y: 0 }
            : { opacity: 0.28, y: isDesktop ? 16 : 10 }
      }
      transition={{
        duration: isDesktop ? 0.62 : 0.34,
        delay: isDesktop ? 0.08 + index * 0.08 : index * 0.04,
        ease: LUX_EASE,
      }}
      onPointerMove={handlePointerMove}
      onClick={() => onSelectProject(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProject(project);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Inspect ${project.title} case study`}
      style={{
        '--mx': '50%',
        '--my': '0%',
        boxShadow: 'var(--shadow-card)',
        ...(prefersReduced || !isDesktop ? {} : { y: scrollY }),
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-300 sm:transition-all sm:hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--signal-accent)_50%,var(--border))] sm:hover:shadow-[var(--shadow-card-hover)] [@media(min-height:800px)]:p-5"
    >
      {/* Subtle cursor-tracked Steel Cobalt spotlight wash on hover */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(380px circle at var(--mx) var(--my), color-mix(in srgb, var(--signal-accent) 10%, transparent), transparent 65%)',
          }}
        />
      )}

      {/* Subtle Steel Cobalt top hairline gleam on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--signal-accent)]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top Meta Row: Index · Context · Status */}
      <div className="relative z-10 mb-2.5 flex items-center justify-between gap-2 [@media(min-height:800px)]:mb-3">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--signal-accent)]">
            {indexNumber}
          </span>
          <span aria-hidden="true" className="opacity-45">
            /
          </span>
          <span className="truncate">{project.context}</span>
        </div>

        {project.liveUrl ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent-2)]/40 bg-[var(--accent-2)]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-2)]">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]" />
            </span>
            <span>{project.status || 'Live'}</span>
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
            <Lock className="h-2.5 w-2.5 text-[var(--signal-accent)]" aria-hidden="true" />
            <span>{project.status || 'Internal'}</span>
          </span>
        )}
      </div>

      {/* Preview Frame */}
      <div className="relative z-10">
        <ProjectPreview
          type={project.previewType}
          image={project.image}
          desktopImage={project.desktopImage}
          mobileImage={project.mobileImage}
          screenshots={project.screenshots}
          previewUrlLabel={project.previewUrlLabel}
          title={project.title}
          autoPlay
        />
      </div>

      {/* Title & Summary */}
      <div className="relative z-10 mt-3 flex-1 [@media(min-height:800px)]:mt-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--signal-accent)] sm:text-[1.18rem]">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-[10.5px] text-[var(--text-muted)]">
            {project.year}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.58] text-[var(--text-secondary)] [@media(min-height:800px)]:text-[13.5px]">
          {project.shortDesc}
        </p>

        {/* Official Full-Color Mini Tech Logo Chips */}
        {visibleTech.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {visibleTech.map((t) => (
              <span
                key={t.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
              >
                <TechLogo logoKey={t.logoKey} className="h-3 w-3 shrink-0" />
                <span>{t.name}</span>
              </span>
            ))}
            {extraTechCount > 0 && (
              <span className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)]">
                +{extraTechCount}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="relative z-10 mt-3 flex items-center justify-between gap-3 border-t border-[var(--border)]/80 pt-2.5 [@media(min-height:800px)]:mt-4 [@media(min-height:800px)]:pt-3.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--signal-accent)]">
          <span>Case Study</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1.5 font-mono text-[10.5px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--signal-accent)] hover:text-[var(--signal-accent)]"
            >
              <span>Live App</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] transition-all duration-200 group-hover:border-[var(--signal-accent)] group-hover:bg-[var(--signal-accent)] group-hover:text-[#0E131A]"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ onSelectProject }) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const inView = useInView(sectionRef, {
    once: false,
    amount: isDesktop ? 0.16 : 0.05,
  });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.01,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px) and (hover: hover)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Opposing subtle parallax on desktop only (locks to 0px on mobile so swiping/tapping BITTrack never jitters)
  const leftCardY = useTransform(smoothScroll, [0, 0.3, 0.7, 1], [26, 0, 0, -26]);
  const rightCardY = useTransform(smoothScroll, [0, 0.3, 0.7, 1], [48, 0, 0, -14]);

  return (
    <section
      id="works"
      ref={sectionRef}
      className="bg-[var(--bg-clean)] py-14 sm:py-16 lg:flex lg:min-h-[calc(100svh-76px)] lg:max-h-[880px] lg:items-center lg:py-2 [@media(min-height:800px)]:py-8"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Split Editorial Header — keeps GitHub CTA inline on desktop for clean 1-screen fit */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, ease: LUX_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
                aria-hidden="true"
              />
              <span>Selected Work</span>
            </motion.div>

            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              <span className="block overflow-hidden pb-0.5">
                <motion.span
                  className="block"
                  initial={
                    prefersReduced
                      ? { y: 0, opacity: 1 }
                      : { y: '105%', opacity: 0.001 }
                  }
                  animate={
                    inView
                      ? { y: '0%', opacity: 1 }
                      : prefersReduced
                        ? { y: 0, opacity: 1 }
                        : { y: '35%', opacity: 0.25 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: inView ? 0.06 : 0,
                    ease: LUX_EASE,
                  }}
                >
                  Projects
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, delay: 0.14, ease: LUX_EASE }}
              className="mt-1.5 max-w-xl text-sm text-[var(--text-secondary)]"
            >
              Enterprise workflow tools and full-stack web apps built from concept to production.
            </motion.p>
          </div>

          <motion.a
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.18, ease: LUX_EASE }}
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)] hover:text-[var(--signal-accent)] sm:inline-flex"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.a>
        </div>

        {/* Symmetrical Showcase Grid (2 flagship cards on desktop, scales cleanly for 3+) */}
        <div
          className={`mt-4 grid grid-cols-1 gap-5 md:gap-6 [@media(min-height:800px)]:mt-7 ${
            projects.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              inView={inView}
              prefersReduced={prefersReduced}
              isDesktop={isDesktop}
              onSelectProject={onSelectProject}
              scrollY={index % 2 === 0 ? leftCardY : rightCardY}
            />
          ))}
        </div>

        {/* Mobile-only GitHub CTA */}
        <div className="mt-6 flex justify-center sm:hidden">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 active:scale-[0.98]"
          >
            <span>View GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
