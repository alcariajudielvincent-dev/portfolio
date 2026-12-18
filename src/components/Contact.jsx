import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback: open mail client if clipboard is unavailable
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'GitHub',
      value: profile.socials.github.replace(/^https?:\/\//, ''),
      href: profile.socials.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: profile.socials.linkedin.replace(/^https?:\/\//, ''),
      href: profile.socials.linkedin,
      icon: Linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/[0.08] bg-[#0b0c10] p-8 sm:p-10"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                04 / Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Get in Touch
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                Interested in collaborating, discussing an engineering role, or talking
                shop? Reach out directly via any of the links below.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200 active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-cyan-400" />
                  <span className="text-cyan-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-cyan-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#060608] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/45"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                  </div>

                  <div className="mt-5">
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="mt-1 truncate font-mono text-xs text-zinc-500 transition-colors group-hover:text-zinc-300">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Subtle Copy Confirmation Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl border border-cyan-400/35 bg-[#0b0e12]/95 px-4 py-3 text-sm text-zinc-100 shadow-xl shadow-black/70 backdrop-blur-md"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-xs">
              Copied <span className="text-cyan-300">{profile.email}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
