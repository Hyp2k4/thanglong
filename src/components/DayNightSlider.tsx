import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { Language } from '../data/citadel';
import { IMAGES, UI_COPY } from '../data/citadel';

type ComparePair = 'doan-mon' | 'kinh-thien';

interface DayNightSliderProps {
  lang: Language;
}

export function DayNightSlider({ lang }: DayNightSliderProps) {
  const [pair, setPair] = useState<ComparePair>('doan-mon');
  const [split, setSplit] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, Math.round(raw))));
  };

  const isDoanMon = pair === 'doan-mon';
  const leftImg = isDoanMon ? IMAGES.doanMonDay : IMAGES.dragonStepsArchive;
  const rightImg = isDoanMon ? IMAGES.doanMonNight : IMAGES.dragonSteps;
  const leftAlt = isDoanMon
    ? UI_COPY.hero.captionDay[lang]
    : lang === 'vi'
    ? 'Ảnh tư liệu xưa thềm rồng Điện Kính Thiên'
    : 'Archival photograph of Kính Thiên Palace dragon steps';
  const rightAlt = isDoanMon
    ? UI_COPY.hero.captionNight[lang]
    : lang === 'vi'
    ? 'Thềm rồng Điện Kính Thiên hiện nay'
    : 'Kính Thiên Palace dragon steps today';
  const leftBadge = isDoanMon
    ? UI_COPY.compare.beforeLabel[lang]
    : UI_COPY.compare.archiveLabel[lang];
  const rightBadge = isDoanMon
    ? UI_COPY.compare.afterLabel[lang]
    : UI_COPY.compare.modernLabel[lang];

  return (
    <div className="mb-16 border-b border-stone-rule pb-14">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] text-ochre">
            {UI_COPY.compare.kicker[lang]}
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {UI_COPY.compare.heading[lang]}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
            {UI_COPY.compare.lead[lang]}
          </p>
        </div>

        {/* Pair switcher */}
        <div
          role="tablist"
          aria-label={UI_COPY.compare.heading[lang]}
          className="flex shrink-0 gap-1 border border-stone-rule bg-white p-0.5 self-start lg:self-end"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isDoanMon}
            onClick={() => {
              setPair('doan-mon');
              setSplit(50);
            }}
            className={`whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
              isDoanMon
                ? 'bg-celadon text-alabaster'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {UI_COPY.compare.tabDoanMon[lang]}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isDoanMon}
            onClick={() => {
              setPair('kinh-thien');
              setSplit(50);
            }}
            className={`whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
              !isDoanMon
                ? 'bg-celadon text-alabaster'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {UI_COPY.compare.tabKinhThien[lang]}
          </button>
        </div>
      </div>

      {/* Interactive split comparison surface */}
      <div
        ref={frameRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden bg-[#171613] shadow-sm touch-none sm:aspect-[21/10]"
      >
        {/* Base right image */}
        <img
          src={rightImg}
          alt={rightAlt}
          referrerPolicy="no-referrer"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Clipped left image */}
        <img
          src={leftImg}
          alt={leftAlt}
          referrerPolicy="no-referrer"
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Subtle vertical divider hairline & draggable handle */}
        <div
          aria-hidden="true"
          style={{ left: `${split}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#FAF9F5]/90"
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF9F5]/80 bg-[#1A1916]/80 text-[#FAF9F5] shadow-md backdrop-blur-xs">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        {/* Clean corner labels */}
        <span className="pointer-events-none absolute bottom-3 left-4 z-10 bg-[#12110E]/70 px-2.5 py-1 text-xs font-medium tracking-wide text-[#FAF9F5]">
          {leftBadge}
        </span>
        <span className="pointer-events-none absolute bottom-3 right-4 z-10 bg-[#12110E]/70 px-2.5 py-1 text-xs font-medium tracking-wide text-[#FAF9F5]">
          {rightBadge}
        </span>

        {/* Accessible keyboard range input */}
        <input
          type="range"
          min={4}
          max={96}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={UI_COPY.compare.ariaSlider[lang]}
          className="sr-only focus-visible:not-sr-only"
        />
      </div>
    </div>
  );
}
