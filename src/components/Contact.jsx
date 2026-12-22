import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import InteractiveField from './InteractiveField';

const LUX_EASE = [0.16, 1, 0.3, 1];

function useManilaTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const fmt = () => {
      try {
        return new Intl.DateTimeFormat('en-PH', {
          timeZone: 'Asia/Manila',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
      } catch {
        return '';
      }
    };
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function Contact({ onNotify }) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const formCardRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const inView = useInView(sectionRef, {
    once: false,
    amount: isDesktop ? 0.16 : 0.05,
  });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.01,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const leftColY = useTransform(smoothScroll, [0, 0.55, 1], [24, 0, 0]);
  const rightFormY = useTransform(smoothScroll, [0, 0.55, 1], [36, 0, 0]);
  const localTime = useManilaTime();

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const hasEmail = Boolean(profile.email?.trim());
  const hasLinkedIn = Boolean(profile.linkedinUrl?.trim());
  const hasFacebook = Boolean(profile.facebookUrl?.trim());
  const hasInstagram = Boolean(profile.instagramUrl?.trim());
  const hasEndpoint = Boolean(profile.contactEndpoint?.trim());

  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
  };

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await copyText(profile.email);
      setCopied(true);
      onNotify?.(`Copied ${profile.email}`);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify?.('Clipboard unavailable');
    }
  };

  const handleFormPointerMove = (e) => {
    const el = formCardRef.current;
    if (!el || prefersReduced) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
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

  const buildMailtoHref = () => {
    if (!hasEmail) return '';
    const subject = `Message from ${form.name.trim() || 'DIEL.DEV Visitor'}`;
    const body = `Hi Judiel,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDraft = async () => {
    try {
      const draft = `To: ${profile.email}\nSubject: Message from ${form.name.trim()}\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
      await copyText(draft);
      setCopiedDraft(true);
      onNotify?.('Message draft copied');
      setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      onNotify?.('Clipboard unavailable');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);
    if (!validate()) return;

    if (!hasEndpoint) {
      const href = buildMailtoHref();
      if (href) {
        window.location.href = href;
      }
      setStatus({
        type: 'draft',
        text: 'Your email draft is ready — if your mail app did not open automatically, use the link below or copy your message.',
      });
      onNotify?.('Opening email draft');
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

      if (!response.ok) throw new Error('Submission failed');

      setForm({ name: '', email: '', message: '' });
      setStatus({
        type: 'success',
        text: 'Thank you for reaching out — your message has been sent.',
      });
      onNotify?.('Message sent');
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send right now. You can open it directly in your email app below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoDraftHref = buildMailtoHref();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-clean)] py-14 sm:py-16 lg:flex lg:min-h-[calc(100svh-136px)] lg:max-h-[840px] lg:items-center lg:py-6 [@media(min-height:800px)]:py-10"
    >
      <InteractiveField subtle />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Editorial Availability & Direct Channels */}
          <motion.div
            style={prefersReduced || !isDesktop ? undefined : { y: leftColY }}
            className="lg:col-span-5"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, ease: LUX_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
                aria-hidden="true"
              />
              <span>Hire Me · Contact</span>
            </motion.div>

            <h2 className="mt-2.5 font-display text-[1.95rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2.3rem] [@media(min-height:800px)]:text-[2.6rem]">
              {["Let's build something", 'worth shipping.'].map((line, idx) => (
                <span key={idx} className="block overflow-hidden pb-[0.05em]">
                  <motion.span
                    className="block"
                    initial={
                      prefersReduced
                        ? { y: 0, opacity: 1 }
                        : { y: '108%', opacity: 0.001 }
                    }
                    animate={
                      inView
                        ? { y: '0%', opacity: 1 }
                        : prefersReduced
                          ? { y: 0, opacity: 1 }
                          : { y: '35%', opacity: 0.25 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: inView ? 0.08 + idx * 0.09 : 0,
                      ease: LUX_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>

            <motion.p
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12 }
              }
              animate={
                inView
                  ? { opacity: 1, y: 0 }
                  : undefined
              }
              transition={{ duration: 0.68, delay: 0.24, ease: LUX_EASE }}
              className="mt-3.5 max-w-[42ch] text-sm leading-[1.68] text-[var(--text-secondary)] sm:text-[14.5px]"
            >
              Open to developer roles, freelance web builds, and enterprise
              Power Platform collaborations.
            </motion.p>

            {/* Availability + Local Cebu Time Card */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.64, delay: 0.32, ease: LUX_EASE }}
              className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
                </span>
                <span>Open to opportunities</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[var(--signal-accent)]" />
                  Cebu, PH
                </span>
                {localTime && (
                  <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                    <Clock className="h-3 w-3 text-[var(--signal-accent)]" />
                    {localTime}
                  </span>
                )}
              </div>
            </motion.div>

            {/* Direct Email Quick-Action Card */}
            {hasEmail && (
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.64, delay: 0.38, ease: LUX_EASE }}
                className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-0.5 block truncate font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--signal-accent)]"
                  >
                    {profile.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title={`Copy ${profile.email}`}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--signal-accent)] hover:text-[var(--signal-accent)] active:scale-[0.96]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[var(--signal-accent)]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {/* Social Links Strip */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.44, ease: LUX_EASE }}
              className="mt-5 flex flex-wrap items-center gap-2.5"
            >
              <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Find Me
              </span>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.95]"
              >
                <Github className="h-[18px] w-[18px]" />
              </a>

              {hasFacebook && (
                <a
                  href={profile.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook profile"
                  title="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.95]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  >
                    <path
                      d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
              )}

              {hasInstagram && (
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram profile (@judiel_alcaria)"
                  title="Instagram (@judiel_alcaria)"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.95]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4.2"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    />
                    <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
                  </svg>
                </a>
              )}

              {hasLinkedIn && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--signal-accent)]/60 hover:text-[var(--signal-accent)] active:scale-[0.95]"
                >
                  <Linkedin className="h-[18px] w-[18px]" />
                </a>
              )}
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Clean Elevated Direct Message Form */}
          <motion.div
            ref={formCardRef}
            onPointerMove={handleFormPointerMove}
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: 22 }
            }
            animate={
              inView
                ? { opacity: 1, y: 0 }
                : prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0.2, y: 20 }
            }
            transition={{ duration: 0.72, delay: 0.14, ease: LUX_EASE }}
            style={{
              '--mx': '50%',
              '--my': '0%',
              boxShadow: 'var(--shadow-card)',
              ...(prefersReduced || !isDesktop ? {} : { y: rightFormY }),
            }}
            className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/98 p-5 sm:p-6 lg:col-span-7 [@media(min-height:800px)]:p-7"
          >
            {/* Subtle cursor-tracked Steel Cobalt spotlight wash */}
            {!prefersReduced && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(420px circle at var(--mx) var(--my), color-mix(in srgb, var(--signal-accent) 8%, transparent), transparent 65%)',
                }}
              />
            )}

            {/* Top Steel Cobalt Hairline Gleam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--signal-accent)]/65 to-transparent"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                  Send a Message
                </h3>
                <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                  Replies within 24h
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                {/* 2-Column Name + Email Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/55 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/75 transition-all focus:border-[var(--signal-accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--signal-accent)]/20"
                    />
                    {errors.name && (
                      <p className="mt-1 font-mono text-[10.5px] text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/55 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/75 transition-all focus:border-[var(--signal-accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--signal-accent)]/20"
                    />
                    {errors.email && (
                      <p className="mt-1 font-mono text-[10.5px] text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/55 px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder-[var(--text-muted)]/75 transition-all focus:border-[var(--signal-accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--signal-accent)]/20 [@media(min-height:800px)]:min-h-[120px]"
                  />
                  {errors.message && (
                    <p className="mt-1 font-mono text-[10.5px] text-red-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  {hasEmail && (
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--signal-accent)]"
                    >
                      <span>Or email directly</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Animated Status Feedback */}
                <AnimatePresence>
                  {status && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: LUX_EASE }}
                      className="rounded-xl border border-[color-mix(in_srgb,var(--signal-accent)_40%,var(--border))] bg-[var(--surface-subtle)]/75 p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      <p>{status.text}</p>
                      {(status.type === 'draft' || status.type === 'error') &&
                        hasEmail && (
                          <div className="mt-2.5 flex flex-wrap items-center gap-3">
                            <a
                              href={mailtoDraftHref}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--signal-accent)] underline underline-offset-4"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open Mail App</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyDraft}
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)] hover:text-[var(--signal-accent)]"
                            >
                              {copiedDraft ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                                  <span>Draft Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>Copy Message</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
