import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Lock, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview';
import { TechLogo } from './TechLogos';
import { lockBodyScroll } from '../utils/assetUrl';

const ease = [0.22, 1, 0.36, 1];

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia('(min-width: 768px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (event) => setIsDesktop(event.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return isDesktop;
}

export default function CaseStudyDrawer({ project, onClose }) {
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const unlockScroll = lockBodyScroll();
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      unlockScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const hasLinks = Boolean(project?.githubUrl?.trim() || project?.liveUrl?.trim());

  const dialogMotion = isDesktop
    ? {
        initial: { opacity: 0, scale: 0.96, y: 12 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.97, y: 8 },
      }
    : {
        initial: { y: '100%' },
        animate: { y: 0 },
        exit: { y: '100%' },
      };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6"
        >
          {/* Backdrop (solid translucent dim on mobile to avoid iOS Safari blur jank; glass blur on md+) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{ backgroundColor: 'var(--backdrop)' }}
            className="fixed inset-0 md:backdrop-blur-[3px]"
          />

          {/* Centered Modal (Desktop) / Full-Width Bottom Sheet (Mobile < md) */}
          <motion.div
            {...dialogMotion}
            transition={{ duration: 0.26, ease }}
            style={{ boxShadow: 'var(--shadow-card-hover)' }}
            className="relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-[var(--border)] bg-[var(--surface)] md:max-h-[88dvh] md:max-w-2xl md:rounded-2xl"
          >
            {/* Mobile grab bar */}
            <div className="flex justify-center pt-2.5 pb-1 md:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--border)]" />
            </div>

            {/* Sticky Header with 44px Close Button */}
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                <span className="text-[var(--accent)] font-medium">{project.context}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/50 active:scale-[0.96]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              style={{
                paddingBottom: 'calc(1.75rem + env(safe-area-inset-bottom))',
                WebkitOverflowScrolling: 'touch',
              }}
              className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7"
            >
              <ProjectPreview
                type={project.previewType}
                image={project.image}
                desktopImage={project.desktopImage}
                mobileImage={project.mobileImage}
                screenshots={project.screenshots}
                previewUrlLabel={project.previewUrlLabel}
                title={project.title}
                expanded
              />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <h3
                  id="case-study-title"
                  className="font-display text-2xl font-bold text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                  {project.status}
                </span>
              </div>

              <p className="mt-3 text-sm leading-[1.68] text-[var(--text-secondary)] sm:text-[15px]">
                {project.shortDesc}
              </p>

              {/* Problem & Solution */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-[1.65] text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--accent-soft)]/60 p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-[1.65] text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              {project.highlights?.length > 0 && (
                <div className="mt-6 border-t border-[var(--border)] pt-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    Key Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item, idx) => {
                      const colonIdx = item.indexOf(':');
                      const hasLead = colonIdx > 0 && colonIdx <= 28;
                      const lead = hasLead ? item.slice(0, colonIdx + 1) : '';
                      const rest = hasLead ? item.slice(colonIdx + 1) : item;
                      return (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-[1.65] text-[var(--text-secondary)]"
                        >
                          <span className="mt-0.5 shrink-0 font-mono text-[11px] font-medium text-[var(--accent)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>
                            {hasLead && (
                              <strong className="font-semibold text-[var(--text-primary)]">
                                {lead}
                              </strong>
                            )}
                            {rest}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Full-Color Tech Stack Logos */}
              {project.tech?.length > 0 && (
                <div className="mt-6 border-t border-[var(--border)] pt-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    Built With
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                      >
                        <TechLogo logoKey={item.logoKey} className="h-4 w-4 shrink-0" />
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Confidentiality Note */}
              {project.confidentialityNote && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-tint)] p-4">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.confidentialityNote}
                  </p>
                </div>
              )}

              {/* Conditional External Links */}
              {hasLinks && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/50"
                    >
                      <Github className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
