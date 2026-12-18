import { motion } from 'framer-motion';
import { Briefcase, Download, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';

const ease = [0.22, 1, 0.36, 1];

export default function ResumeSummary() {
  return (
    <section
      id="resume"
      className="bg-studio-tint scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            A Summary Of My Resume
          </h2>
        </motion.div>

        {/* Two Side-by-Side Clean White Cards matching TOM.DEV */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, ease }}
            style={{ boxShadow: 'var(--shadow-card)' }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border)] pb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Education
              </h3>
            </div>

            <div className="mt-5 divide-y divide-[var(--border)]">
              {profile.education.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-mono text-[11px] font-medium text-[var(--accent)]">
                    {item.period}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                    {item.institution}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.credential}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.08, ease }}
            style={{ boxShadow: 'var(--shadow-card)' }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border)] pb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Briefcase className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Experience
              </h3>
            </div>

            <div className="mt-5 divide-y divide-[var(--border)]">
              {profile.experience.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-mono text-[11px] font-medium text-[var(--accent)]">
                    {item.period}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                    {item.organization}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                    {item.role}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Conditional Centered Download CV Link (shown only when showResumeButton is true) */}
        {profile.showResumeButton && profile.resumeUrl && (
          <div className="mt-8 flex justify-center">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4 text-[var(--accent)]" />
              <span>Download CV PDF</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
