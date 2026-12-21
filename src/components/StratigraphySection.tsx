import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { Language } from '../data/citadel';
import { STRATIGRAPHY, UI_COPY } from '../data/citadel';

interface StratigraphySectionProps {
  lang: Language;
}

export function StratigraphySection({ lang }: StratigraphySectionProps) {
  const [selectedId, setSelectedId] = useState('ly');
  const prefersReduced = useReducedMotion();
  const active =
    STRATIGRAPHY.find((layer) => layer.id === selectedId) ?? STRATIGRAPHY[0];

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="mx-auto max-w-[1320px] scroll-mt-16 px-6 py-20 sm:px-10 lg:py-28"
    >
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.14em] text-ochre">
            {UI_COPY.timelineSection.kicker[lang]}
          </p>
          <h2
            id="timeline-heading"
            className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] text-ink"
          >
            {UI_COPY.timelineSection.heading[lang]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {UI_COPY.timelineSection.lead[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive vertical soil strata stack */}
          <div
            role="listbox"
            aria-label={UI_COPY.timelineSection.heading[lang]}
            className="flex flex-col border-y border-stone-rule lg:col-span-6"
          >
            {STRATIGRAPHY.map((layer) => {
              const isSelected = layer.id === active.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(layer.id)}
                  className={`group flex w-full items-center justify-between gap-4 border-b border-stone-rule/70 px-4 py-4 text-left transition-colors last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-celadon ${
                    isSelected
                      ? 'bg-white shadow-xs'
                      : 'bg-transparent hover:bg-limestone/60'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105"
                      style={{ backgroundColor: layer.swatch }}
                    />
                    <div className="min-w-0">
                      <p
                        className={`font-serif text-xl font-semibold leading-tight ${
                          isSelected ? 'text-celadon' : 'text-ink'
                        }`}
                      >
                        {layer.era[lang]}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-ink-subtle">
                        {layer.location[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right font-mono text-xs tabular-nums">
                    <p className={isSelected ? 'font-medium text-ink' : 'text-ink-muted'}>
                      {layer.years}
                    </p>
                    <p className="mt-0.5 text-ink-subtle">{layer.depth}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active layer detail dossier */}
          <div className="lg:col-span-6 lg:pt-1">
            <AnimatePresence mode="wait">
              <motion.article
                key={`${active.id}-${lang}`}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-8 shadow-xs sm:p-10"
              >
                <div className="flex items-center justify-between gap-4 border-b border-stone-rule pb-4">
                  <p className="font-mono text-xs tabular-nums text-celadon">
                    {active.years} · {active.depth}
                  </p>
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-12"
                    style={{ backgroundColor: active.swatch }}
                  />
                </div>

                <p className="mt-6 text-xs font-medium tracking-[0.1em] text-ochre">
                  {active.era[lang]}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-ink">
                  {active.headline[lang]}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted">
                  {active.narrative[lang]}
                </p>

                <dl className="mt-8 divide-y divide-stone-rule/70 border-t border-stone-rule text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs text-ink-subtle">
                      {UI_COPY.timelineSection.artifactsLabel[lang]}
                    </dt>
                    <dd className="mt-1 text-ink">{active.artifacts[lang]}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-ink-subtle">
                      {UI_COPY.timelineSection.siteLabel[lang]}
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{active.location[lang]}</dd>
                  </div>
                </dl>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
