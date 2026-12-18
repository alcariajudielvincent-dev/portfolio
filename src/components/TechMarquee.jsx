import { profile } from '../data/profile';

function TriangleDivider() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
      fill="currentColor"
    >
      <path d="M8 2.2C8.9 5.9 10.6 9.8 14 13.4C11.4 12.1 9.5 11.7 8 11.7C6.5 11.7 4.6 12.1 2 13.4C5.4 9.8 7.1 5.9 8 2.2Z" />
    </svg>
  );
}

export default function TechMarquee() {
  const items = profile.marqueeItems;

  return (
    <div
      aria-label="Developer focus highlights"
      className="marquee-wrapper relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-3.5"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1].map((loopIdx) => (
          <div
            key={loopIdx}
            aria-hidden={loopIdx === 1}
            className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10"
          >
            {items.map((label) => (
              <div
                key={`${loopIdx}-${label}`}
                className="flex items-center gap-8 sm:gap-10"
              >
                <span className="whitespace-nowrap font-display text-sm font-semibold tracking-[-0.01em] text-[var(--text-primary)] sm:text-[15px]">
                  {label}
                </span>
                <TriangleDivider />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
