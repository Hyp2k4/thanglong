import { motion, useScroll, useSpring } from 'framer-motion';
import { Globe } from 'lucide-react';
import type { Language } from '../data/citadel';
import { UI_COPY } from '../data/citadel';

interface TopBarProps {
  lang: Language;
  activeSection: string;
  onToggleLang: () => void;
}

export function TopBar({ lang, activeSection, onToggleLang }: TopBarProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { id: 'intro', label: UI_COPY.nav.intro[lang] },
    { id: 'monuments', label: UI_COPY.nav.monuments[lang] },
    { id: 'timeline', label: UI_COPY.nav.timeline[lang] },
    { id: 'visit', label: UI_COPY.nav.visit[lang] },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-rule bg-alabaster/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-4">
          <img
            src="/assets/aistudio/Logo_Ho_ng_th_nh_Th_ng_Long_952d3c8f.jpg"
            alt={UI_COPY.intro.logoAlt[lang]}
            referrerPolicy="no-referrer"
            className="h-10 w-10 object-contain mix-blend-multiply"
          />
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap font-serif text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-celadon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-celadon"
          >
            {UI_COPY.brand}
          </a>
        </div>
        <nav
          aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-celadon ${isActive ? 'text-celadon' : 'text-ink-muted hover:text-ink'
                  }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-celadon"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single bilingual switch action */}
        <button
          type="button"
          onClick={onToggleLang}
          aria-label={lang === 'vi' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang Tiếng Việt'}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-stone-rule bg-white px-3.5 py-2 text-xs font-medium tracking-wide text-ink transition-colors hover:border-celadon hover:text-celadon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-celadon"
        >
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'vi' ? 'English' : 'Tiếng Việt'}</span>
        </button>
      </div>

      {/* Subtle reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-celadon"
      />
    </header>
  );
}
