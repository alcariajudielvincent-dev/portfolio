import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { TechLogo } from './TechLogos';

const ease = [0.22, 1, 0.36, 1];

export default function TechStack() {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section
      id="skills"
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
            My Programming Skills
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm text-[var(--text-secondary)] sm:text-[15px]">
            Core tools and languages I work with daily.
          </p>
        </motion.div>

        {/* Balanced 3×3 (mobile/tablet) -> 9-col (desktop) Full-Color Official Logo Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, delay: 0.05, ease }}
          className="mx-auto mt-10 grid max-w-5xl grid-cols-3 gap-4 sm:gap-5 lg:grid-cols-9"
        >
          {profile.coreSkills.map((skill) => {
            const isActive = activeSkill?.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onMouseEnter={() => setActiveSkill(skill)}
                onMouseLeave={() => setActiveSkill(null)}
                onFocus={() => setActiveSkill(skill)}
                onBlur={() => setActiveSkill(null)}
                onClick={() =>
                  setActiveSkill((prev) => (prev?.id === skill.id ? null : skill))
                }
                aria-label={`${skill.name} — ${skill.description}`}
                className="group flex flex-col items-center gap-2 text-center focus:outline-none"
              >
                <span
                  style={{ boxShadow: 'var(--shadow-card)' }}
                  className={`flex h-14 w-14 items-center justify-center rounded-xl border bg-[var(--surface)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-card-hover)] active:scale-[0.96] sm:h-16 sm:w-16 ${
                    isActive
                      ? 'border-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                      : 'border-[var(--border)] group-hover:border-[var(--accent)]/45'
                  }`}
                >
                  <TechLogo logoKey={skill.logoKey} className="h-8 w-8 sm:h-9 sm:w-9" />
                </span>
                <span
                  className={`text-[11px] font-medium leading-tight transition-colors sm:text-xs ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                  }`}
                >
                  {skill.name}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Clean Interactive Caption Line (updates on hover or tap, zero layout jump) */}
        <div className="mx-auto mt-6 flex min-h-[2.75rem] max-w-xl items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {activeSkill ? (
              <motion.p
                key={activeSkill.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 text-xs text-[var(--text-secondary)] sm:text-sm"
              >
                <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                  {activeSkill.category}
                </span>
                <span className="mx-2 text-[var(--border)]">·</span>
                <span>{activeSkill.description}</span>
              </motion.p>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="font-mono text-[11px] text-[var(--text-muted)]"
              >
                Hover or tap any skill to see how I use it
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Quiet Secondary Familiar Tools Row */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-center gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:gap-5">
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
            Also Familiar With
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {profile.secondaryTools.map((tool) => (
              <span
                key={tool.id}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
              >
                <TechLogo logoKey={tool.logoKey} className="h-4 w-4 shrink-0 opacity-90" />
                <span>{tool.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
