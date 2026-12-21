import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import type { Language } from '../data/citadel';
import { IMAGES, UI_COPY } from '../data/citadel';
import {
  countWords,
  estimateReadSeconds,
  joinParagraphs,
} from '../utils/presentation';

interface IntroSectionProps {
  lang: Language;
}

export function IntroSection({ lang }: IntroSectionProps) {
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const paragraphs = UI_COPY.intro.paragraphs[lang];
  const fullText = useMemo(() => joinParagraphs(paragraphs), [paragraphs]);
  const words = useMemo(() => countWords(fullText), [fullText]);
  const readSeconds = useMemo(() => estimateReadSeconds(words), [words]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="mx-auto max-w-[1320px] scroll-mt-16 px-6 py-20 sm:px-10 lg:py-28"
    >
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
      >
        {/* Heading column featuring official crest */}
        <div className="lg:col-span-4">
          <div className="mb-6 inline-block bg-alabaster">
            <img
              src={IMAGES.officialLogo}
              alt={UI_COPY.intro.logoAlt[lang]}
              referrerPolicy="no-referrer"
              className="h-28 w-28 object-contain mix-blend-multiply sm:h-32 sm:w-32"
            />
          </div>

          <p className="text-xs font-medium tracking-[0.14em] text-ochre">
            {UI_COPY.intro.kicker[lang]}
          </p>
          <h2
            id="intro-heading"
            className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] text-ink"
          >
            {UI_COPY.intro.heading[lang]}
          </h2>

          <p className="mt-5 font-mono text-xs tabular-nums text-ink-subtle">
            {words} {UI_COPY.intro.wordLabel[lang]}
            <span aria-hidden="true"> · </span>
            ~{readSeconds} {UI_COPY.intro.readLabel[lang]}
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap border border-stone-rule bg-white px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-celadon hover:text-celadon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-celadon"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-celadon" aria-hidden="true" />
                <span>{UI_COPY.intro.copiedBtn[lang]}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                <span>{UI_COPY.intro.copyBtn[lang]}</span>
              </>
            )}
          </button>
        </div>

        {/* Broadsheet reading column */}
        <article className="max-w-[68ch] space-y-5 lg:col-span-8">
          {paragraphs.map((paragraph, index) => (
            <p
              key={`${lang}-${index}`}
              className={`font-serif text-[1.2rem] leading-[1.78] text-ink sm:text-[1.28rem] ${
                index === 0 ? 'drop-cap' : ''
              }`}
            >
              {paragraph}
            </p>
          ))}
        </article>
      </motion.div>

      {/* Four quiet heritage metrics */}
      <div className="mt-20 grid grid-cols-2 gap-8 border-y border-stone-rule py-8 md:grid-cols-4">
        {UI_COPY.intro.stats.map((stat) => (
          <div key={stat.label.en}>
            <p className="font-serif text-3xl font-semibold lining-nums tabular-nums text-celadon sm:text-4xl">
              {lang === 'vi' ? stat.value : stat.valueEn}
            </p>
            <p className="mt-1.5 text-xs text-ink-muted">{stat.label[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
