import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import Projects from './components/Projects';
import AboutSection from './components/AboutSection';
import PhilosophyStrip from './components/PhilosophyStrip';
import TechStack from './components/TechStack';
import ResumeSummary from './components/ResumeSummary';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import StartupIntro from './components/StartupIntro';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeProject, setActiveProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);
  const activeTransitionRef = useRef(null);

  const applyThemeDom = useCallback((nextTheme) => {
    document.documentElement.setAttribute('data-theme', nextTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        nextTheme === 'dark' ? '#161719' : '#EEECE8'
      );
    }
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    applyThemeDom(theme);
  }, [theme, applyThemeDom]);

  const toggleTheme = useCallback(
    (event) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (
        prefersReducedMotion ||
        typeof document.startViewTransition !== 'function'
      ) {
        setTheme(nextTheme);
        return;
      }

      if (activeTransitionRef.current) {
        try {
          activeTransitionRef.current.skipTransition();
        } catch {
          // Ignore if already finished
        }
        activeTransitionRef.current = null;
      }

      const triggerEl = event?.currentTarget;
      let x = window.innerWidth - 96;
      let y = 40;
      if (triggerEl && typeof triggerEl.getBoundingClientRect === 'function') {
        const rect = triggerEl.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (
        typeof event?.clientX === 'number' &&
        typeof event?.clientY === 'number' &&
        (event.clientX !== 0 || event.clientY !== 0)
      ) {
        x = event.clientX;
        y = event.clientY;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const isToDark = nextTheme === 'dark';
      const root = document.documentElement;
      root.dataset.themeTransition = isToDark ? 'to-dark' : 'to-light';
      root.classList.add('theme-switching');

      const transition = document.startViewTransition(() => {
        applyThemeDom(nextTheme);
        flushSync(() => {
          setTheme(nextTheme);
        });
        window.dispatchEvent(
          new CustomEvent('portfolio-theme-sync', { detail: nextTheme })
        );
      });

      activeTransitionRef.current = transition;

      transition.ready
        .then(() => {
          root.classList.remove('theme-switching');

          const clipPath = [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ];

          root.animate(
            {
              clipPath: isToDark ? [...clipPath].reverse() : clipPath,
            },
            {
              duration: isToDark ? 900 : 950,
              easing: isToDark
                ? 'cubic-bezier(0.36, 0.06, 0.22, 1)'
                : 'cubic-bezier(0.32, 0.08, 0.24, 1)',
              fill: 'both',
              pseudoElement: isToDark
                ? '::view-transition-old(root)'
                : '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          root.classList.remove('theme-switching');
        });

      transition.finished
        .catch(() => {
          // Ignore AbortError from rapid clicks
        })
        .finally(() => {
          root.classList.remove('theme-switching');
          if (activeTransitionRef.current === transition) {
            delete root.dataset.themeTransition;
            activeTransitionRef.current = null;
          }
        });
    },
    [theme, applyThemeDom]
  );

  const triggerToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-clean)] text-[var(--text-primary)]">
      <StartupIntro theme={theme} />
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        {/* Unified Above-the-Fold Hero + Moving Tech Logo Strip (fits 100svh cleanly on every laptop & monitor) */}
        <div className="md:flex md:min-h-[100svh] md:max-h-[980px] md:flex-col">
          <Hero />
          <TechMarquee />
        </div>
        <AboutSection />
        <PhilosophyStrip />
        <TechStack />
        <Projects onSelectProject={setActiveProject} />
        <ResumeSummary />
        <Contact onNotify={triggerToast} />
      </main>

      <Footer theme={theme} />

      <ChatWidget onNotify={triggerToast} hidden={Boolean(activeProject)} />

      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      {/* Subtle Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{
              bottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
              boxShadow: 'var(--shadow-card-hover)',
            }}
            className="fixed left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs text-[var(--text-primary)]"
          >
            <Check className="h-3.5 w-3.5 text-[var(--accent-2)]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
