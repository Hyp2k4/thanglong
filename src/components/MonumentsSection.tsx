import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Language } from '../data/citadel';
import { MONUMENTS, UI_COPY } from '../data/citadel';
import { getWrappedIndex } from '../utils/presentation';
import { EditorialImage } from './EditorialImage';
import { DayNightSlider } from './DayNightSlider';

interface MonumentsSectionProps {
  lang: Language;
}

export function MonumentsSection({ lang }: MonumentsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const active = MONUMENTS[activeIndex] ?? MONUMENTS[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') {
        setActiveIndex((curr) => getWrappedIndex(curr, 1, MONUMENTS.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((curr) => getWrappedIndex(curr, -1, MONUMENTS.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section
      id="monuments"
      aria-labelledby="monuments-heading"
      className="scroll-mt-16 bg-limestone/45 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <DayNightSlider lang={lang} />

        <div className="flex flex-col justify-between gap-6 border-b border-stone-rule pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-ochre">
              {UI_COPY.monumentsSection.kicker[lang]}
            </p>
            <h2
              id="monuments-heading"
              className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] text-ink"
            >
              {UI_COPY.monumentsSection.heading[lang]}
            </h2>
          </div>

          {/* Clean single-row monument selector */}
          <div
            role="tablist"
            aria-label={UI_COPY.monumentsSection.heading[lang]}
            className="flex flex-wrap gap-1 lg:flex-nowrap"
          >
            {MONUMENTS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-celadon ${
                    selected
                      ? 'bg-celadon text-alabaster'
                      : 'text-ink-muted hover:bg-white hover:text-ink'
                  }`}
                >
                  {item.tabLabel[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Monument Plate */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.id}-${lang}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <figure className="flex flex-col lg:col-span-7">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`${UI_COPY.monumentsSection.zoomHint[lang]}: ${active.title[lang]}`}
                className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-celadon"
              >
                <EditorialImage
                  src={active.image}
                  alt={active.title[lang]}
                  className="aspect-[4/3] w-full bg-limestone"
                  imgClassName="group-hover:scale-[1.03]"
                  priority
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#141310]/75 px-3 py-1.5 text-xs font-medium text-[#FAF9F5] opacity-90 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{UI_COPY.monumentsSection.zoomHint[lang]}</span>
                </span>
              </button>
              <figcaption className="mt-3 font-serif text-sm italic text-ink-subtle">
                <span className="font-mono text-xs not-italic text-ink-muted">
                  {active.figure}
                </span>
                <span aria-hidden="true"> — </span>
                {active.caption[lang]}
              </figcaption>
            </figure>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-celadon">
                  {active.subtitle[lang]}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-semibold text-ink sm:text-[2.1rem]">
                  {active.title[lang]}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.72] text-ink-muted">
                  {active.description[lang]}
                </p>

                <dl className="mt-7 divide-y divide-stone-rule border-y border-stone-rule text-sm">
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-ink-subtle">{UI_COPY.monumentsSection.labels.period[lang]}</dt>
                    <dd className="col-span-2 text-ink">{active.period[lang]}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-ink-subtle">{UI_COPY.monumentsSection.labels.material[lang]}</dt>
                    <dd className="col-span-2 text-ink">{active.material[lang]}</dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-ink-subtle">{UI_COPY.monumentsSection.labels.role[lang]}</dt>
                    <dd className="col-span-2 text-ink">{active.role[lang]}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4">
                <p className="font-serif text-sm italic leading-relaxed text-ink-muted">
                  {UI_COPY.monumentsSection.labels.note[lang]}: {active.visitorNote[lang]}
                </p>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={UI_COPY.monumentsSection.prevPhoto[lang]}
                    onClick={() =>
                      setActiveIndex((curr) => getWrappedIndex(curr, -1, MONUMENTS.length))
                    }
                    className="flex h-9 w-9 items-center justify-center border border-stone-rule bg-white text-ink transition-colors hover:border-celadon hover:text-celadon"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={UI_COPY.monumentsSection.nextPhoto[lang]}
                    onClick={() =>
                      setActiveIndex((curr) => getWrappedIndex(curr, 1, MONUMENTS.length))
                    }
                    className="flex h-9 w-9 items-center justify-center border border-stone-rule bg-white text-ink transition-colors hover:border-celadon hover:text-celadon"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Subtle 6-thumbnail contact strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-stone-rule pt-8 sm:grid-cols-3 lg:grid-cols-6">
          {MONUMENTS.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-celadon ${
                  selected ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                }`}
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden border transition-colors ${
                    selected ? 'border-celadon' : 'border-transparent'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 truncate text-xs font-medium text-ink">
                  <span className="mr-1.5 font-mono text-[11px] tabular-nums text-ink-subtle">
                    {item.figure}
                  </span>
                  {item.tabLabel[lang]}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-screen Lightbox Viewer */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.title[lang]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#12110E]/92 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative flex w-full max-w-5xl flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between text-[#FAF9F5]">
                <p className="font-serif text-xl font-semibold">
                  {active.title[lang]}
                </p>
                <button
                  type="button"
                  aria-label={UI_COPY.monumentsSection.closeLightbox[lang]}
                  onClick={() => setLightboxOpen(false)}
                  className="flex h-10 w-10 items-center justify-center text-[#FAF9F5]/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative overflow-hidden bg-[#1D1B17]">
                <img
                  src={active.image}
                  alt={active.title[lang]}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-full object-contain"
                />
                <button
                  type="button"
                  aria-label={UI_COPY.monumentsSection.prevPhoto[lang]}
                  onClick={() =>
                    setActiveIndex((curr) => getWrappedIndex(curr, -1, MONUMENTS.length))
                  }
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#141310]/70 text-[#FAF9F5] transition-colors hover:bg-[#141310]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={UI_COPY.monumentsSection.nextPhoto[lang]}
                  onClick={() =>
                    setActiveIndex((curr) => getWrappedIndex(curr, 1, MONUMENTS.length))
                  }
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#141310]/70 text-[#FAF9F5] transition-colors hover:bg-[#141310]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 font-serif text-sm italic text-[#DDD7C9]">
                {active.caption[lang]}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
