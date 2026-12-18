import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            03 / About
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Background
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Short, scannable bio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-7"
          >
            <p className="text-lg font-medium leading-snug text-zinc-100 sm:text-xl">
              {profile.about.headline}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {profile.about.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-cyan-400/80" />
              <span>Based in {profile.location}</span>
            </div>
          </motion.div>

          {/* Scannable highlight blocks */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="space-y-3 lg:col-span-5"
          >
            {profile.about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/[0.08] bg-[#0b0c10] p-4 transition-colors duration-200 hover:border-cyan-400/30"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400/90">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
