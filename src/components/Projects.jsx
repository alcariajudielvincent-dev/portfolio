import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import ProjectPreview from './ProjectPreview';

const ease = [0.22, 1, 0.36, 1];

export default function Projects({ onSelectProject }) {
  return (
    <section
      id="works"
      className="scroll-mt-20 bg-[var(--bg-clean)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            My Works
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm text-[var(--text-secondary)] sm:text-[15px]">
            A few apps I&rsquo;m building and supporting—more on the way.
          </p>
        </motion.div>

        {/* Symmetrical Centered Card Grid (balanced for 2 projects, scales cleanly for 3+) */}
        <div
          className={`mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 ${
            projects.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease }}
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
              style={{ boxShadow: 'var(--shadow-card)' }}
              className="group flex cursor-pointer flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-[var(--shadow-card-hover)] active:scale-[0.995] sm:p-5"
            >
              {/* Top Preview Frame */}
              <ProjectPreview
                type={project.previewType}
                image={project.image}
                title={project.title}
              />

              {/* Compact Outlined Pill Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Uppercase Title + 2-Line Description paired with Circular ↗ Button */}
              <div className="mt-4 flex flex-1 items-end justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.01em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-lg">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {project.shortDesc}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-text)]"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Centered Bottom CTA mirroring TOM.DEV */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease }}
          className="mt-10 flex justify-center"
        >
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            <span>View GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
