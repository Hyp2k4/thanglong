import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Moon, Sun } from 'lucide-react';
import type { Language } from '../data/citadel';
import { IMAGES, UI_COPY } from '../data/citadel';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [mood, setMood] = useState<'day' | 'night'>('night');
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label={UI_COPY.hero.title[lang]}
      className="relative flex min-h-[calc(100vh-4rem)] max-h-[860px] w-full items-end overflow-hidden bg-[#171613] text-[#FAF9F5]"
    >
      {/* Crossfading real Đoan Môn photographs (Daylight vs Twilight lanterns) */}
      <motion.div
        style={prefersReduced ? undefined : { y: yOffset, scale: imgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={mood}
            src={mood === 'day' ? IMAGES.doanMonDay : IMAGES.doanMonNight}
            alt={mood === 'day' ? UI_COPY.hero.captionDay[lang] : UI_COPY.hero.captionNight[lang]}
            referrerPolicy="no-referrer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#12110E]/92 via-[#12110E]/42 to-[#12110E]/18"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#12110E]/72 via-[#12110E]/18 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-14 pt-28 sm:px-10 sm:pb-20">
        <motion.div
          key={lang}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#EAE6DC]/95">
            {UI_COPY.hero.kicker[lang]}
          </p>

          <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.01em] text-[#FAF9F5]">
            {UI_COPY.hero.title[lang]}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E7E3D8] sm:text-lg">
            {UI_COPY.hero.subtitle[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#monuments"
              className="group inline-flex items-center gap-2.5 whitespace-nowrap bg-[#FAF9F5] px-6 py-3 text-sm font-medium text-[#1A1916] transition-colors hover:bg-[#ECEAE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F5]"
            >
              <span>{UI_COPY.hero.cta[lang]}</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {/* Subtle real-photo Day / Twilight atmosphere switch */}
            <div
              role="group"
              aria-label={lang === 'vi' ? 'Chuyển ánh sáng ảnh' : 'Switch hero lighting'}
              className="inline-flex border border-[#FAF9F5]/40 bg-[#12110E]/45 p-0.5 backdrop-blur-xs"
            >
              <button
                type="button"
                onClick={() => setMood('day')}
                aria-pressed={mood === 'day'}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                  mood === 'day'
                    ? 'bg-[#FAF9F5] text-[#1A1916]'
                    : 'text-[#FAF9F5]/85 hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{UI_COPY.hero.dayMode[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => setMood('night')}
                aria-pressed={mood === 'night'}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                  mood === 'night'
                    ? 'bg-[#FAF9F5] text-[#1A1916]'
                    : 'text-[#FAF9F5]/85 hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{UI_COPY.hero.twilightMode[lang]}</span>
              </button>
            </div>
          </div>
        </motion.div>

        <p className="mt-10 font-serif text-xs italic text-[#ECE7DA] lg:absolute lg:bottom-14 lg:right-10 lg:mt-0 lg:text-right">
          {mood === 'day' ? UI_COPY.hero.captionDay[lang] : UI_COPY.hero.captionNight[lang]}
        </p>
      </div>
    </section>
  );
}
