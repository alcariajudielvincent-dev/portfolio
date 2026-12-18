import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0b0c10] shadow-2xl shadow-black/80"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#060608]/80 text-zinc-300 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectVisual type={project.visualType} />

            <div className="p-6 sm:p-8">
              {/* Metadata strip */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-cyan-300">
                  {project.category}
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-zinc-400">
                  {project.status}
                </span>
                <span className="text-zinc-500">{project.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-cyan-300/90">{project.tagline}</p>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                {project.description || project.summary}
              </p>

              {/* Metrics */}
              {project.metrics?.length > 0 && (
                <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-mono text-base font-semibold text-white sm:text-lg">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500 sm:text-xs">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Highlights */}
              {project.highlights?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Key Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Full Tech Stack */}
              {project.tech?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Tech Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-all hover:bg-cyan-300"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
