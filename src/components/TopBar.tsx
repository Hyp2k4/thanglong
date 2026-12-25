import { motion, useScroll, useSpring } from 'framer-motion';
import { UI_COPY } from '../data/citadel';

interface TopBarProps {
  activeSection: string;
}

export function TopBar({ activeSection }: TopBarProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navItems = [
    { id: 'intro', label: UI_COPY.nav.intro },
    { id: 'monuments', label: UI_COPY.nav.monuments },
    { id: 'timeline', label: UI_COPY.nav.timeline },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-rule bg-alabaster/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-8 lg:px-10">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <img
            src="/assets/aistudio/Logo_Ho_ng_th_nh_Th_ng_Long_952d3c8f.jpg"
            alt={UI_COPY.intro.logoAlt}
            referrerPolicy="no-referrer"
            className="h-10 w-10 shrink-0 object-contain mix-blend-multiply"
          />
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap font-serif text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-celadon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-celadon"
          >
            {UI_COPY.brand}
          </a>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 md:flex lg:gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-celadon ${
                  isActive ? 'text-celadon' : 'text-ink-muted hover:text-ink'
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

        <a
          href="#visit"
          className="inline-flex shrink-0 items-center whitespace-nowrap border border-stone-rule bg-white px-3.5 py-2 text-xs font-medium tracking-wide text-ink transition-colors hover:border-celadon hover:text-celadon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-celadon"
        >
          {UI_COPY.nav.visit}
        </a>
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
