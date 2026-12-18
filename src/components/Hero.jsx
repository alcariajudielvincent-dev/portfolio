import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
// Uncomment Download below when you enable the Resume PDF button
// import { Download } from 'lucide-react';
import { profile } from '../data/profile';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const scrollToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06]"
    >
      {/* Subtle monochrome grid & understated cyan top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-cyan-400/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center px-6 py-24 sm:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Status Pill */}
          <motion.div variants={itemVariants} className="mb-8 inline-flex">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span>{profile.availability}</span>
            </span>
          </motion.div>

          {/* Name & Role */}
          <motion.p
            variants={itemVariants}
            className="mb-3 font-mono text-sm tracking-wide text-cyan-400/90"
          >
            {profile.role}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-zinc-100 px-5 py-3 text-sm font-medium text-zinc-950 transition-all duration-200 hover:bg-cyan-300 hover:shadow-[0_0_28px_-6px_rgba(34,211,238,0.65)] active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="group inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.02] px-5 py-3 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/[0.06] hover:text-white active:scale-[0.98]"
            >
              <Mail className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-cyan-400" />
              <span>Contact Me</span>
            </a>

            {/*
              Future Resume PDF Button — place your file at public/resume.pdf,
              uncomment the Download import at the top of this file, and uncomment below:

            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-transparent px-5 py-3 text-sm font-medium text-zinc-400 transition-all duration-200 hover:border-cyan-400/40 hover:text-cyan-300 active:scale-[0.98]"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>
            */}
          </motion.div>
        </motion.div>

        {/* Minimal bottom scroll hint */}
        <motion.a
          href="#projects"
          onClick={(e) => scrollToSection(e, 'projects')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          aria-label="Scroll to projects"
          className="mt-20 inline-flex w-fit items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-cyan-400 sm:mt-24"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          <span>scroll to explore</span>
        </motion.a>
      </div>
    </section>
  );
}
