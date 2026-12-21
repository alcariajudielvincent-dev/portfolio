import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Info, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';
import InteractiveField from './InteractiveField';

const ease = [0.22, 1, 0.36, 1];

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'info' | 'error', text: string }
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(profile.email?.trim());
  const hasLinkedIn = Boolean(profile.linkedinUrl?.trim());
  const hasEndpoint = Boolean(profile.contactEndpoint?.trim());

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = profile.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      onNotify?.(`Copied ${profile.email}`);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify?.('Clipboard unavailable');
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 6) {
      next.message = 'Please enter a short message (at least 6 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);
    if (!validate()) return;

    if (!hasEndpoint) {
      setStatus({
        type: 'info',
        text: 'This form is ready to connect—add a Formspree or Web3Forms URL to contactEndpoint in src/data/profile.js to enable direct submissions.',
      });
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(profile.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setForm({ name: '', email: '', message: '' });
      setStatus({
        type: 'success',
        text: 'Thank you for reaching out—your message has been sent.',
      });
      onNotify?.('Message sent');
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send your message right now. Please try again or reach out via GitHub.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoDraftHref = hasEmail
    ? `mailto:${profile.email}?subject=${encodeURIComponent(
        `Portfolio inquiry from ${form.name.trim() || 'visitor'}`
      )}&body=${encodeURIComponent(form.message.trim())}`
    : '';

  return (
    <section
      id="contact"
      className="bg-studio-tint relative scroll-mt-16 overflow-hidden border-t border-[var(--border)] py-16 sm:py-24"
    >
      <InteractiveField subtle />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Left Column: Let's Connect */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease }}
            className="md:col-span-5"
          >
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Let&rsquo;s Connect
            </h2>
            <p className="mt-3 text-sm leading-[1.68] text-[var(--text-secondary)] sm:text-[15px]">
              I&rsquo;m always glad to connect with recruiters, mentors, and fellow
              developers regarding internships, entry-level roles, or web and Power
              Platform projects.
            </p>

            {/* 44px × 44px Crisp Icon Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                style={{ boxShadow: 'var(--shadow-card)' }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.96]"
              >
                <Github className="h-5 w-5" />
              </a>

              {hasLinkedIn && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.96]"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}

              {hasEmail && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title={`Copy ${profile.email}`}
                  style={{ boxShadow: 'var(--shadow-card)' }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.96]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--accent-2)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--accent)]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Column: Let's Get In Touch Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.06, ease }}
            className="md:col-span-7"
          >
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Let&rsquo;s Get In Touch
            </h2>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 font-mono text-[11px] text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 font-mono text-[11px] text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Message"
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 font-mono text-[11px] text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Sending...' : 'Submit'}</span>
                </button>
              </div>

              {status && (
                <div
                  role="status"
                  className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <div className="space-y-2">
                      <p>{status.text}</p>
                      {status.type === 'info' && hasEmail && (
                        <a
                          href={mailtoDraftHref}
                          className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] underline underline-offset-4"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in email app instead</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
