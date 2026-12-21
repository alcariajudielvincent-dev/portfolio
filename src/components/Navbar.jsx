import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';

const NAV_LINKS = [
  { id: 'works', label: 'Works' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
];

const ease = [0.22, 1, 0.36, 1];

export default function Navbar({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
      if (window.scrollY < 160) setActiveSection('');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = [...NAV_LINKS.map((l) => l.id), 'contact'];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      style={{
        backgroundColor: scrolled || mobileOpen ? 'var(--surface-glass)' : 'var(--bg-tint)',
        paddingTop: 'env(safe-area-inset-top)',
      }}
      className={`sticky top-0 z-40 backdrop-blur-md transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[var(--border)]'
          : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6"
      >
        {/* Left: Bold uppercase DIEL.DEV wordmark with subtle --accent dot */}
        <a
          href="#top"
          onClick={(e) => scrollTo(e, 'top')}
          className="inline-flex min-h-[44px] items-center font-display text-lg font-extrabold tracking-[-0.03em] text-[var(--text-primary)] transition-opacity hover:opacity-80"
        >
          <span>DIEL</span>
          <span className="text-[var(--accent-2)]">.</span>
          <span>DEV</span>
        </a>

        {/* Right (Desktop): Links + Theme Toggle + Hire Me CTA */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollTo(e, link.id)}
                    className={`relative py-1 text-sm transition-colors duration-200 ${
                      active
                        ? 'font-semibold text-[var(--accent)]'
                        : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-bar"
                        transition={{ duration: 0.24, ease }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to Obsidian Light' : 'Switch to Obsidian Dark'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/45 hover:text-[var(--text-primary)] active:scale-[0.97]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <a
              href="#contact"
              onClick={(e) => scrollTo(e, 'contact')}
              className="inline-flex min-h-[44px] items-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Right (Mobile): Theme Toggle + Hamburger */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors active:scale-[0.96]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors active:scale-[0.96]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Down Drawer (48px tap targets) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)] md:hidden"
          >
            <div className="mx-auto max-w-5xl px-4 py-3">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const active = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => scrollTo(e, link.id)}
                        className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                          active
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 border-t border-[var(--border)] pt-3">
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, 'contact')}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[var(--accent)] text-sm font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Hire Me · {profile.shortName}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
