import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectCategories } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              01 / Projects
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Selected Work
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              A focused selection of software projects. Click any card to inspect architecture
              details, stack choices, and links.
            </p>
          </div>

          {/* Interactive category filter */}
          {projectCategories.length > 2 && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] p-1"
            >
              {projectCategories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                      isSelected ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-cyan-300"
                      />
                    )}
                    <span className="relative z-10 font-medium">{category}</span>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open details for ${project.title}`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0c10] text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/45 hover:shadow-[0_16px_48px_-24px_rgba(34,211,238,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              <ProjectVisual type={project.visualType} compact />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-cyan-400/90">{project.category}</span>
                  <span className="text-zinc-500">
                    {project.status} · {project.year}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-cyan-200">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-zinc-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                </div>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>

                {/* Tech badges */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors group-hover:border-white/15"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="font-mono text-[11px] text-zinc-500">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
