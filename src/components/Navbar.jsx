import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { smoothScrollToId } from '../utils/smoothScroll';
import DielMark from './DielMark';

const NAV_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'works', label: 'Projects' },
  { id: 'resume', label: 'Experience' },
];

const LUX_EASE = [0.16, 1, 0.3, 1];
const CELESTIAL_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 26,
  mass: 0.75,
};

const SUN_RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Precision 60fps SVG Celestial Morph:
 * - In Dark mode: shows crisp Sun (invites switching to Light)
 * - In Light mode: smoothly carves out a Crescent Moon via animated SVG mask + collapsing rays
 */
function ThemeIcon({ theme }) {
  const maskId = useId();
  const showSun = theme === 'dark';

  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      animate={{ rotate: showSun ? 0 : -28 }}
      transition={CELESTIAL_SPRING}
      className="h-[18px] w-[18px] overflow-visible"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle
            r="6.2"
            fill="black"
            initial={false}
            animate={{
              cx: showSun ? 23 : 15.2,
              cy: showSun ? 1 : 8.6,
            }}
            transition={CELESTIAL_SPRING}
          />
        </mask>
      </defs>

      {/* Core Celestial Disc (Sun center <-> Crescent Moon) */}
      <motion.circle
        cx="12"
        cy="12"
        fill="currentColor"
        mask={`url(#${maskId})`}
        initial={false}
        animate={{ r: showSun ? 4.6 : 7.4 }}
        transition={CELESTIAL_SPRING}
      />

      {/* 8 Radiating Sun Beams (bloom outward in Dark mode, retract cleanly in Light mode) */}
      <motion.g
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        initial={false}
        animate={{
          opacity: showSun ? 1 : 0,
          scale: showSun ? 1 : 0.35,
          rotate: showSun ? 0 : 45,
        }}
        transition={{ duration: 0.28, ease: LUX_EASE }}
        style={{ transformOrigin: '12px 12px' }}
      >
        {SUN_RAY_ANGLES.map((deg) => (
          <line
            key={deg}
            x1="12"
            y1="2.2"
            x2="12"
            y2="4.2"
            transform={`rotate(${deg} 12 12)`}
          />
        ))}
      </motion.g>
    </motion.svg>
  );
}

export default function Navbar({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('top');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = null;

    const computeActive = () => {
      rafId = null;
      const y = window.scrollY;
      setScrolled(y > 18);

      if (y < 100) {
        setActiveSection('top');
        return;
      }

      const probeY = Math.min(200, window.innerHeight * 0.28);

      const contactEl = document.getElementById('contact');
      const atPageBottom =
        y + window.innerHeight >= document.documentElement.scrollHeight - 36;
      if (contactEl) {
        const contactRect = contactEl.getBoundingClientRect();
        if (contactRect.top <= probeY || atPageBottom) {
          setActiveSection('contact');
          return;
        }
      }

      let current = 'top';
      for (let i = 0; i < NAV_LINKS.length; i++) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = NAV_LINKS[i].id;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const scrollTo = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    smoothScrollToId(id, 76);
  };

  return (
    <header
      style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top))' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 sm:px-6"
    >
      {/* Floating Glassmorphic Pill Dock (always exact 1:1 scale for razor-sharp text) */}
      <nav
        aria-label="Primary"
        style={{
          backgroundColor: 'var(--nav-glass)',
          boxShadow:
            scrolled || mobileOpen
              ? 'var(--nav-shadow-scrolled)'
              : 'var(--nav-shadow)',
        }}
        className="pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-[var(--nav-border)] px-3 backdrop-blur-md transition-[box-shadow,background-color] duration-300 sm:h-[58px] sm:px-3.5"
      >
        {/* Left: 17D Stickers Mark + DIEL.DEV wordmark */}
        <a
          href="#top"
          onClick={(e) => scrollTo(e, 'top')}
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-full pl-2 pr-2 font-display text-base font-extrabold tracking-[-0.03em] text-[var(--text-primary)] transition-opacity hover:opacity-90 sm:gap-2.5 sm:text-[17px]"
        >
          <DielMark
            size={22}
            accent={theme === 'dark' ? '#7AA2E3' : '#2F5D9B'}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:rotate-6"
          />
          <span>
            DIEL
            <span style={{ color: theme === 'dark' ? '#7AA2E3' : '#2F5D9B' }}>
              .
            </span>
            DEV
          </span>
        </a>

        {/* Center (Desktop): Segmented Glass Links with Silky Sliding Active Pill */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-[var(--border)]/60 bg-[var(--surface-subtle)]/45 p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => scrollTo(e, link.id)}
                  className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-200 lg:px-4 ${
                    active
                      ? 'font-semibold text-[var(--accent-text)]'
                      : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                        mass: 0.85,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right (Desktop): Animated Theme Toggle + Hire Me Pill */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={(e) => onToggleTheme(e)}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
            }
            className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text-secondary)] transition-[border-color,color,box-shadow,transform] duration-200 hover:border-[var(--signal-accent)]/70 hover:text-[var(--text-primary)] hover:shadow-[0_0_14px_-3px_color-mix(in_srgb,var(--signal-accent)_55%,transparent)] active:scale-[0.92]"
          >
            <ThemeIcon theme={theme} />
          </button>

          <a
            href="#contact"
            aria-current={activeSection === 'contact' ? 'location' : undefined}
            onClick={(e) => scrollTo(e, 'contact')}
            style={
              activeSection === 'contact'
                ? {
                    boxShadow:
                      '0 0 18px -2px color-mix(in srgb, var(--signal-accent) 75%, transparent)',
                  }
                : undefined
            }
            className={`inline-flex h-10 items-center rounded-full px-4 text-[13px] font-semibold transition-all duration-300 active:scale-[0.96] ${
              activeSection === 'contact'
                ? 'bg-[var(--signal-accent)] text-[#0E131A]'
                : 'bg-[var(--accent)] text-[var(--accent-text)] hover:bg-[var(--accent-hover)]'
            }`}
          >
            Hire Me
          </a>
        </div>

        {/* Right (Mobile): Theme Toggle + Menu Button */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={(e) => onToggleTheme(e)}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-secondary)] transition-[border-color,color,transform] duration-200 hover:border-[var(--signal-accent)]/70 hover:text-[var(--text-primary)] active:scale-[0.92]"
          >
            <ThemeIcon theme={theme} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-primary)] transition-colors active:scale-[0.94]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.16, ease: LUX_EASE }}
                className="inline-flex"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile Floating Glass Drawer (48px tap targets + staggered links) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.24, ease: LUX_EASE }}
            style={{
              backgroundColor: 'var(--nav-glass)',
              boxShadow: 'var(--nav-shadow-scrolled)',
            }}
            className="pointer-events-auto mx-auto mt-2.5 max-w-5xl overflow-hidden rounded-3xl border border-[var(--nav-border)] p-3 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const active = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: idx * 0.035,
                      ease: LUX_EASE,
                    }}
                  >
                    <a
                      href={`#${link.id}`}
                      aria-current={active ? 'location' : undefined}
                      onClick={(e) => scrollTo(e, link.id)}
                      className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[var(--accent)] font-semibold text-[var(--accent-text)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]/70'
                      }`}
                    >
                      <span>{link.label}</span>
                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal-accent)]" />
                      )}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-2.5 border-t border-[var(--border)]/70 pt-2.5">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[var(--signal-accent)] text-sm font-semibold text-[#0E131A] transition-opacity hover:opacity-90"
              >
                Hire Me · {profile.shortName}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
