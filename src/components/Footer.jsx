import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-text)]">
      <div
        style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
        className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 pt-5 text-center sm:flex-row sm:px-6 sm:text-left"
      >
        <p className="font-mono text-xs opacity-90">
          © 2026 {profile.fullName} · {profile.brandName}
        </p>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs opacity-75">
            Built with React &amp; Tailwind
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-[var(--footer-text)] transition-opacity hover:opacity-75"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
