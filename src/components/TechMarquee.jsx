import { profile } from '../data/profile';
import { smoothScrollToId } from '../utils/smoothScroll';
import { TechLogo } from './TechLogos';

export default function TechMarquee() {
  const techItems = profile.keyboardSkills.filter((skill) => !skill.isAction);

  const jumpToStack = (event) => {
    event.preventDefault();
    smoothScrollToId('skills', 76);
  };

  return (
    <div
      id="hero-marquee"
      aria-label="Core technology stack marquee"
      className="marquee-wrapper relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/85 py-2 backdrop-blur-sm sm:py-2.5"
    >
      <div className="marquee-viewport overflow-hidden py-1.5">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((loopIdx) => (
            <div
              key={loopIdx}
              aria-hidden={loopIdx === 1}
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-3.5 sm:pr-3.5"
            >
              {techItems.map((item) => {
                const pillAccent = item.accentColor || item.color;
                return (
                  <a
                    key={`${loopIdx}-${item.id}`}
                    href="#skills"
                    tabIndex={loopIdx === 1 ? -1 : 0}
                    onClick={jumpToStack}
                    title={`${item.name} — ${item.category} (Jump to Tech Stack)`}
                    style={{ '--pill-accent': pillAccent }}
                    className="marquee-pill group inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-clean)]/90 px-3.5 py-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] active:scale-[0.97]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-110">
                      <TechLogo logoKey={item.logoKey} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="whitespace-nowrap font-display text-[13px] font-semibold tracking-[-0.01em]">
                      {item.name}
                    </span>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
