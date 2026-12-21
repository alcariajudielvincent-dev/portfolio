import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';
import {
  INITIAL_ASSISTANT_MESSAGE,
  QUICK_PROMPTS,
  generateAssistantReply,
} from '../utils/portfolioAssistant';
import { smoothScrollToId } from '../utils/smoothScroll';
import { lockBodyScroll } from '../utils/assetUrl';
import DielMark from './DielMark';

const LUX_EASE = [0.16, 1, 0.3, 1];

/**
 * Cleanly formats both **bold** and *italic* inline spans (including wrapped quotes)
 * so raw markdown asterisks never appear literally in assistant messages.
 */
function FormattedMessage({ text }) {
  const lines = String(text || '').split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return null;
        const parts = line.split(/(\*\*[\s\S]+?\*\*|\*[^*\n]+?\*)/g);
        return (
          <p key={lineIdx} className="leading-[1.52]">
            {parts.map((part, i) => {
              if (!part) return null;
              if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
                return (
                  <strong
                    key={i}
                    className="font-semibold text-[var(--text-primary)]"
                  >
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
                return (
                  <em
                    key={i}
                    className="italic text-[var(--text-primary)]/90"
                  >
                    {part.slice(1, -1)}
                  </em>
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export default function ChatWidget({ onNotify, hidden = false }) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return !window.matchMedia('(min-width: 640px)').matches;
  });
  const [messages, setMessages] = useState([INITIAL_ASSISTANT_MESSAGE]);
  const [suggestedPrompts, setSuggestedPrompts] = useState(QUICK_PROMPTS);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chipScroll, setChipScroll] = useState({ left: false, right: false });

  const scrollBoxRef = useRef(null);
  const chipRailRef = useRef(null);
  const lastTurnRef = useRef(null);
  const inputRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 640px)');
    const sync = () => setIsMobile(!mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Lock background page scroll on mobile while chat sheet is open (iOS Safari rubber-band safe)
  useEffect(() => {
    if (!open || !isMobile) return;
    const unlock = lockBodyScroll();
    return () => unlock();
  }, [open, isMobile]);

  // Enable vertical mouse-wheel -> horizontal scrolling + track left/right overflow arrows
  useEffect(() => {
    const rail = chipRailRef.current;
    if (!rail || !open) return;

    const updateArrows = () => {
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      setChipScroll({
        left: rail.scrollLeft > 4,
        right: maxScroll - rail.scrollLeft > 4,
      });
    };

    const onWheel = (e) => {
      if (rail.scrollWidth <= rail.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        rail.scrollLeft += e.deltaY;
      }
    };

    rail.scrollLeft = 0;
    updateArrows();
    const t = setTimeout(updateArrows, 60);

    rail.addEventListener('scroll', updateArrows, { passive: true });
    rail.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', updateArrows, { passive: true });

    return () => {
      clearTimeout(t);
      rail.removeEventListener('scroll', updateArrows);
      rail.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', updateArrows);
    };
  }, [open, suggestedPrompts]);

  const nudgeChipRail = (delta) => {
    const rail = chipRailRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: delta,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  // Close cleanly on Esc
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Focus input when opened on desktop (never auto-pop mobile keyboard)
  useEffect(() => {
    if (!open || isMobile) return;
    const isFine = window.matchMedia?.('(pointer: fine)').matches;
    if (isFine) {
      const t = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
  }, [open, isMobile]);

  // Smart scroll positioning: keeps latest question + top of DIEL's answer visible
  useEffect(() => {
    const box = scrollBoxRef.current;
    if (!box || !open) return;

    const alignView = () => {
      const behavior = prefersReduced ? 'auto' : 'smooth';
      const anchor = lastTurnRef.current;

      if (anchor && messages.length > 1) {
        const anchorTop = Math.max(0, anchor.offsetTop - 12);
        const remainingHeight = box.scrollHeight - anchorTop;

        if (remainingHeight > box.clientHeight) {
          box.scrollTo({ top: anchorTop, behavior });
          return;
        }
      }

      box.scrollTo({ top: box.scrollHeight, behavior });
    };

    alignView();
    const t = setTimeout(alignView, 90);
    return () => clearTimeout(t);
  }, [messages, isTyping, open, prefersReduced]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  if (hidden) return null;

  const handleCopyEmail = async () => {
    if (!profile.email) return;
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
      onNotify?.(`Copied ${profile.email}`);
    } catch {
      onNotify?.('Clipboard unavailable');
    }
  };

  const sendQuestion = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
    ]);
    setDraft('');
    setIsTyping(true);

    const delay = prefersReduced ? 60 : 300 + Math.min(180, trimmed.length * 4);
    replyTimerRef.current = setTimeout(() => {
      const reply = generateAssistantReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          actions: reply.actions || [],
        },
      ]);
      if (reply.followUps?.length) {
        setSuggestedPrompts(reply.followUps);
      }
      setIsTyping(false);
    }, delay);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(draft);
  };

  const handleReset = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setSuggestedPrompts(QUICK_PROMPTS);
    setDraft('');
    if (!isMobile) inputRef.current?.focus();
  };

  const handleActionScroll = (targetId) => {
    if (window.innerWidth < 768) {
      setOpen(false);
      // Allow mobile scroll lock to release before scrolling to target section
      setTimeout(() => smoothScrollToId(targetId, 76), 50);
      return;
    }
    smoothScrollToId(targetId, 76);
  };

  let lastUserIdx = -1;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === 'user') {
      lastUserIdx = i;
      break;
    }
  }

  const chatPanelBody = (
    <>
      {/* Steel Cobalt Top Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full shrink-0 bg-gradient-to-r from-transparent via-[var(--signal-accent)]/80 to-transparent"
      />

      {/* Mobile grab handle */}
      <div className="flex justify-center pt-2 sm:hidden" aria-hidden="true">
        <span className="h-1 w-9 rounded-full bg-[var(--border)]" />
      </div>

      {/* Compact Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border)]/80 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[color-mix(in_srgb,var(--signal-accent)_45%,var(--border))] bg-[var(--surface-subtle)]">
            <DielMark size={18} accent="#68A4DF" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                Ask DIEL
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--signal-accent)_16%,transparent)] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[var(--signal-accent)]">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                Auto-Reply
              </span>
            </div>
            <p className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]"
                aria-hidden="true"
              />
              <span>Online · Interview &amp; Portfolio Q&amp;A</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {messages.length > 1 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              title="Reset conversation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--signal-accent)] hover:text-[var(--text-primary)] sm:h-8 sm:w-8"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chatbox"
            title="Close"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--signal-accent)] hover:text-[var(--text-primary)] sm:h-8 sm:w-8"
          >
            <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          </button>
        </div>
      </div>

      {/* Roomy, Scroll-Contained Messages Feed */}
      <div
        ref={scrollBoxRef}
        aria-live="polite"
        style={{ WebkitOverflowScrolling: 'touch' }}
        className="relative min-h-[200px] flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-3.5 py-3.5 sm:h-[345px] sm:max-h-[370px]"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const isLatestQuestion = idx === lastUserIdx;
            return (
              <motion.div
                key={msg.id}
                ref={isLatestQuestion ? lastTurnRef : undefined}
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: LUX_EASE }}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13px] sm:text-[12.5px] ${
                    isUser
                      ? 'rounded-br-md bg-[var(--accent)] font-medium text-[var(--accent-text)]'
                      : 'rounded-bl-md border border-[var(--border)] bg-[var(--surface-subtle)]/85 text-[var(--text-secondary)]'
                  }`}
                >
                  {isUser ? (
                    <p className="leading-[1.48]">{msg.text}</p>
                  ) : (
                    <FormattedMessage text={msg.text} />
                  )}

                  {!isUser && msg.actions?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[var(--border)]/70 pt-2">
                      {msg.actions.map((act) => {
                        if (act.copyEmail) {
                          return (
                            <button
                              key={act.label}
                              type="button"
                              onClick={handleCopyEmail}
                              className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--signal-accent)] hover:text-[var(--signal-accent)]"
                            >
                              <Copy className="h-2.5 w-2.5" />
                              <span>{act.label}</span>
                            </button>
                          );
                        }
                        if (act.scrollTo) {
                          return (
                            <button
                              key={act.label}
                              type="button"
                              onClick={() => handleActionScroll(act.scrollTo)}
                              className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--signal-accent)] hover:text-[var(--signal-accent)]"
                            >
                              <span>{act.label}</span>
                              <ArrowDownRight className="h-2.5 w-2.5" />
                            </button>
                          );
                        }
                        return (
                          <a
                            key={act.label}
                            href={act.href}
                            target={act.external ? '_blank' : undefined}
                            rel={act.external ? 'noreferrer' : undefined}
                            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-[color-mix(in_srgb,var(--signal-accent)_45%,var(--border))] bg-[color-mix(in_srgb,var(--signal-accent)_12%,var(--surface))] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--signal-accent)] transition-colors hover:bg-[color-mix(in_srgb,var(--signal-accent)_22%,var(--surface))]"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-2.5 w-2.5" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[var(--border)] bg-[var(--surface-subtle)]/85 px-3 py-2">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay: dot * 0.16,
                    ease: 'easeInOut',
                  }}
                  className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]"
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Sleek Single-Row Scrollable Follow-Up Rail */}
      <div className="relative shrink-0 border-t border-[var(--border)]/65 bg-[var(--surface-subtle)]/35 px-3 py-2">
        {chipScroll.left && (
          <button
            type="button"
            onClick={() => nudgeChipRail(-160)}
            aria-label="Scroll prompts left"
            className="absolute bottom-0 left-0 top-0 z-10 hidden w-8 items-center justify-start bg-gradient-to-r from-[var(--surface)] via-[var(--surface)]/92 to-transparent pl-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--signal-accent)] sm:flex"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
        )}

        <div
          ref={chipRailRef}
          style={{ WebkitOverflowScrolling: 'touch' }}
          className="chip-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto overscroll-x-contain scroll-smooth pb-1.5"
        >
          {suggestedPrompts.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendQuestion(q)}
              className="min-h-[32px] shrink-0 touch-manipulation whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[10.5px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--signal-accent)] hover:text-[var(--signal-accent)] active:scale-[0.96] sm:min-h-0 sm:px-2.5 sm:text-[10px]"
            >
              {q}
            </button>
          ))}
        </div>

        {chipScroll.right && (
          <button
            type="button"
            onClick={() => nudgeChipRail(160)}
            aria-label="Scroll prompts right"
            className="absolute bottom-0 right-0 top-0 z-10 hidden w-8 items-center justify-end bg-gradient-to-l from-[var(--surface)] via-[var(--surface)]/92 to-transparent pr-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--signal-accent)] sm:flex"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Composer (16px on mobile prevents iOS Safari auto-zoom on focus) */}
      <form
        onSubmit={handleSubmit}
        style={
          isMobile
            ? { paddingBottom: 'calc(0.65rem + env(safe-area-inset-bottom))' }
            : undefined
        }
        className="flex shrink-0 items-center gap-2 border-t border-[var(--border)]/80 bg-[var(--surface)] p-2.5 sm:p-3"
      >
        <label htmlFor="diel-popup-chat-input" className="sr-only">
          Ask a question about Judiel
        </label>
        <input
          ref={inputRef}
          id="diel-popup-chat-input"
          type="text"
          autoComplete="off"
          placeholder="Ask anything about Judiel..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/60 px-3 py-2 text-[16px] text-[var(--text-primary)] placeholder-[var(--text-muted)]/80 transition-colors focus:border-[var(--signal-accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--signal-accent)]/20 sm:text-[13px]"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Send question"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-text)] transition-transform hover:bg-[var(--accent-hover)] active:scale-[0.95] disabled:cursor-not-allowed disabled:opacity-45 sm:h-9 sm:w-9"
        >
          <Send className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
        </button>
      </form>
    </>
  );

  return (
    <>
      {/* Mobile Dimmed Backdrop + Anchored Full-Width Bottom Sheet (< 640px) */}
      <AnimatePresence>
        {open && isMobile && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Ask DIEL portfolio assistant"
              initial={prefersReduced ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReduced ? { opacity: 1 } : { y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { y: '100%' }}
              transition={{ duration: 0.26, ease: LUX_EASE }}
              style={{ boxShadow: 'var(--shadow-card-hover)' }}
              className="relative z-10 mx-2.5 mb-2.5 flex max-h-[76dvh] w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              {chatPanelBody}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Floating Corner Popup + Responsive Launcher */}
      <div
        style={{
          bottom: isMobile
            ? 'calc(1rem + env(safe-area-inset-bottom))'
            : 'calc(5.25rem + env(safe-area-inset-bottom))',
        }}
        className="fixed right-4 z-40 flex flex-col items-end sm:right-6"
      >
        <AnimatePresence>
          {open && !isMobile && (
            <motion.div
              role="dialog"
              aria-label="Ask DIEL portfolio assistant"
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.94 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.95 }
              }
              transition={{ duration: 0.26, ease: LUX_EASE }}
              style={{
                boxShadow: 'var(--shadow-card-hover)',
                maxHeight: 'calc(100svh - 196px)',
              }}
              className="mb-3 hidden w-[400px] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/98 backdrop-blur-md sm:flex"
            >
              {chatPanelBody}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Circular Launcher on Mobile (<640px, hidden while sheet is open) / Full Pill on Desktop */}
        {(!open || !isMobile) && (
          <motion.button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close Ask DIEL chat' : 'Open Ask DIEL chat'}
            aria-expanded={open}
            whileHover={isMobile ? undefined : { y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.18, ease: LUX_EASE }}
            style={{
              boxShadow: open
                ? '0 10px 30px -8px color-mix(in srgb, var(--signal-accent) 55%, rgba(0,0,0,0.5))'
                : 'var(--shadow-card-hover)',
            }}
            className={`group relative inline-flex h-12 w-12 touch-manipulation items-center justify-center rounded-full border transition-colors duration-200 sm:w-auto sm:gap-2.5 sm:px-4 sm:backdrop-blur-md ${
              open
                ? 'border-[var(--signal-accent)] bg-[var(--signal-accent)] text-[#0E131A]'
                : 'border-[color-mix(in_srgb,var(--signal-accent)_45%,var(--border))] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--signal-accent)] sm:bg-[var(--surface)]/95'
            }`}
          >
            {!open && (
              <span
                className="absolute -right-0.5 -top-0.5 flex h-3 w-3"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-70" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[var(--bg-clean)] bg-[var(--accent-2)]" />
              </span>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'chat'}
                initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
                transition={{ duration: 0.16, ease: LUX_EASE }}
                className="inline-flex items-center justify-center"
              >
                {open ? (
                  <X className="h-4 w-4" />
                ) : (
                  <MessageSquare className="h-5 w-5 text-[var(--signal-accent)] sm:h-4 sm:w-4" />
                )}
              </motion.span>
            </AnimatePresence>

            <span className="hidden font-display text-[13px] font-bold tracking-[-0.01em] sm:inline">
              {open ? 'Close' : 'Ask DIEL'}
            </span>
          </motion.button>
        )}
      </div>
    </>
  );
}
