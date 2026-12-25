import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { MonumentsSection } from './components/MonumentsSection';
import { StratigraphySection } from './components/StratigraphySection';
import { VisitFooter } from './components/VisitFooter';

export default function App() {
  const [activeSection, setActiveSection] = useState('intro');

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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-alabaster text-ink">
        <TopBar activeSection={activeSection} />

        <main>
          <HeroSection />
          <IntroSection />
          <MonumentsSection />
          <StratigraphySection />
        </main>

        <VisitFooter />
      </div>
    </MotionConfig>
  );
}
