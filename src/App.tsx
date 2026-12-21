import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Language } from './data/citadel';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { MonumentsSection } from './components/MonumentsSection';
import { StratigraphySection } from './components/StratigraphySection';
import { VisitFooter } from './components/VisitFooter';

const LANG_STORAGE_KEY = 'thang-long-lang';

function getInitialLang(): Language {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'en' || queryLang === 'vi') return queryLang;
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'vi';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [activeSection, setActiveSection] = useState('intro');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'vi'
        ? 'Hoàng thành Thăng Long — Di sản Văn hóa Thế giới'
        : 'Imperial Citadel of Thăng Long — UNESCO World Heritage';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Track active navigation link softly on scroll
  useEffect(() => {
    const ids = ['intro', 'monuments', 'timeline', 'visit'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div data-lang={lang} className="min-h-screen bg-alabaster text-ink">
        <TopBar
          lang={lang}
          activeSection={activeSection}
          onToggleLang={handleToggleLang}
        />

        <main>
          <HeroSection lang={lang} />
          <IntroSection lang={lang} />
          <MonumentsSection lang={lang} />
          <StratigraphySection lang={lang} />
        </main>

        <VisitFooter lang={lang} onToggleLang={handleToggleLang} />
      </div>
    </MotionConfig>
  );
}
