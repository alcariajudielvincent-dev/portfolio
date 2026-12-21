import { profile } from '../data/profile';
import { smoothScrollToId } from '../utils/smoothScroll';
import DielMark from './DielMark';

const FOOTER_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'works', label: 'Projects' },
  { id: 'resume', label: 'Experience' },
];

export default function Footer({ theme = 'dark' }) {
  const year = new Date().getFullYear();

  const handleNav = (e, id) => {
    e.preventDefault();
    smoothScrollToId(id, 76);
  };

  return (
    <footer
      id="site-footer"
      className="border-t border-[var(--border)] bg-[var(--footer-bg)] text-[var(--footer-text)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-4.5 text-center sm:px-6 sm:pb-[calc(1.25rem+env(safe-area-inset-bottom))] md:flex-row md:text-left">
        {/* Left: Brand + Copyright (single crisp line) */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:flex-nowrap md:justify-start">
          <a
            href="#top"
            onClick={(e) => handleNav(e, 'top')}
            className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-extrabold tracking-[-0.02em] text-white transition-opacity hover:opacity-85"
          >
            <DielMark
              size={17}
              accent={theme === 'dark' ? '#7AA2E3' : '#68A4DF'}
              aria-hidden="true"
            />
            <span>
              DIEL<span className="text-[#7AA2E3]">.</span>DEV
            </span>
          </a>

          <span
            aria-hidden="true"
            className="hidden h-3 w-px shrink-0 bg-white/15 sm:inline-block"
          />

          <div className="flex flex-col leading-snug">
            <p className="font-mono text-[11px] font-medium text-[var(--footer-text)]/90 sm:whitespace-nowrap">
              © {year} {profile.fullName}
            </p>
            <p className="font-mono text-[10px] text-[var(--footer-text)]/60">
              All rights reserved.
            </p>
          </div>
        </div>

        {/* Center: Clean Quick Links on wide desktop */}
        <nav
          aria-label="Footer"
          className="hidden items-center gap-4 font-mono text-[11px] text-[var(--footer-text)]/70 xl:flex"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNav(e, link.id)}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Location & Stack */}
        <p className="shrink-0 whitespace-nowrap font-mono text-[11px] text-[var(--footer-text)]/70">
          Cebu, PH · Built with React &amp; Tailwind
        </p>
      </div>
    </footer>
  );
}
