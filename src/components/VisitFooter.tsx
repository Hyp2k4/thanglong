import type { Language } from '../data/citadel';
import { UI_COPY } from '../data/citadel';

interface VisitFooterProps {
  lang: Language;
  onToggleLang: () => void;
}

export function VisitFooter({ lang, onToggleLang }: VisitFooterProps) {
  return (
    <footer
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-16 border-t border-stone-rule bg-limestone/50"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-ochre">
              {UI_COPY.visitSection.kicker[lang]}
            </p>
            <h2
              id="visit-heading"
              className="mt-2 font-serif text-[clamp(2rem,3.2vw,2.6rem)] font-semibold leading-[1.1] text-ink"
            >
              {UI_COPY.visitSection.heading[lang]}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
              {UI_COPY.visitSection.lead[lang]}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-6 border-t border-stone-rule pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:pt-2">
            {UI_COPY.visitSection.details.map((item) => (
              <div key={item.label.en} className="border-t border-stone-rule pt-4">
                <dt className="text-xs text-ink-subtle">{item.label[lang]}</dt>
                <dd className="mt-1.5 font-serif text-xl font-semibold text-ink">
                  {item.value[lang]}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-stone-rule pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="inline-block bg-[#F1EFE7]">
              <img
                src="/assets/aistudio/Logo_Ho_ng_th_nh_Th_ng_Long_952d3c8f.jpg"
                alt={UI_COPY.intro.logoAlt[lang]}
                referrerPolicy="no-referrer"
                className="h-10 w-10 object-contain mix-blend-multiply"
              />
            </div>
            <p>{UI_COPY.visitSection.footerNote[lang]}</p>
          </div>
          <button
            type="button"
            onClick={onToggleLang}
            className="whitespace-nowrap border-b border-stone-rule pb-0.5 font-medium text-ink-muted transition-colors hover:border-celadon hover:text-celadon"
          >
            {lang === 'vi' ? 'Read in English' : 'Đọc bằng Tiếng Việt'}
          </button>
        </div>
      </div>
    </footer>
  );
}
