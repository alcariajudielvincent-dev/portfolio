import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import InteractiveField from './InteractiveField';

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
  const prefersReduced = useReducedMotion();

  const scrollTo = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" className="bg-studio-tint relative overflow-hidden">
      <InteractiveField />
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
          {/* Left Column (renders FIRST on mobile above the fold) */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="md:col-span-7"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-semibold text-[var(--text-secondary)]"
            >
              {profile.greeting}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              style={{ fontSize: 'clamp(2.35rem, 5vw, 3.75rem)' }}
              className="mt-1.5 font-display font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]"
            >
              <span className="block">{profile.firstNameLine}</span>
              <span className="block">{profile.lastNameLine}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl text-[15px] leading-[1.68] text-[var(--text-secondary)] sm:text-base"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#works"
                onClick={(e) => scrollTo(e, 'works')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <span>View Works</span>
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
                <span>Contact</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Circular Portrait Stage + Floating Role Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
            className="flex justify-center md:col-span-5 md:justify-end"
          >
            <div className="group relative flex items-center justify-center">
              {/* Crisp Circular Portrait Backdrop */}
              <div
                style={{ boxShadow: 'var(--shadow-card)' }}
                className="relative flex h-[240px] w-[240px] items-center justify-center overflow-hidden rounded-full border-4 border-[var(--surface)] bg-[var(--surface)] ring-1 ring-[var(--border)] transition-all duration-300 group-hover:scale-[1.02] group-hover:ring-[var(--accent)]/40 sm:h-[290px] sm:w-[290px] lg:h-[340px] lg:w-[340px]"
              >
                {/* Soft geometric pine-mist shape behind portrait (echoes TOM.DEV) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[var(--surface-subtle)]"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 320"
                  className="pointer-events-none absolute inset-0 h-full w-full text-[var(--accent-soft)]"
                  fill="none"
                >
                  <path
                    d="M175 68L255 114V206L175 252L95 206V114L175 68Z"
                    fill="currentColor"
                    opacity="0.85"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="134"
                    stroke="var(--border)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                </svg>

                {!imageFailed && profile.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt={profile.fullName}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="relative z-10 h-full w-full scale-[1.05] rounded-full object-cover object-[50%_14%] transition-transform duration-500 group-hover:scale-[1.08]"
                  />
                ) : (
                  /* Clean Warm Studio Placeholder inside Circle */
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center">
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
              </div>

              {/* Floating Role Pill overlapping lower-left edge of circle */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }
                style={{ boxShadow: 'var(--shadow-card-hover)' }}
                className="absolute bottom-1 -left-2 z-20 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-text)] sm:bottom-3 sm:-left-8 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                <span>{profile.roleBadge}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
