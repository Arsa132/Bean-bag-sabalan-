import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faq';
import { useLocale } from '../i18n/LocaleContext';

export default function FaqSection() {
  const { t, pick } = useLocale();
  const [openId, setOpenId] = useState(faqs[0].id);

  return (
    <section
      id="faq"
      data-reveal
      aria-labelledby="faq-heading"
      className="mx-auto max-w-3xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="text-center">
        <p className="text-[10px] font-semibold text-brand sm:text-[11px]">{t('faq.eyebrow')}</p>
        <h2
          id="faq-heading"
          className="mt-2 font-serif text-2xl uppercase tracking-[0.1em] text-plum sm:text-3xl"
        >
          {t('faq.title')}
        </h2>
        <p className="mt-3 text-sm text-muted sm:text-base">{t('faq.subtitle')}</p>
      </div>

      <ul className="mt-8 space-y-2.5">
        {faqs.map((item) => {
          const open = openId === item.id;
          return (
            <li
              key={item.id}
              className={`overflow-hidden rounded-xl border transition duration-200 ${
                open ? 'border-brand/30 bg-white shadow-card' : 'border-blush-deep/70 bg-white/60'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                aria-expanded={open}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-button-${item.id}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
              >
                <span className="text-[13px] font-semibold text-plum sm:text-sm">{pick(item.q)}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-brand transition duration-200 ${
                    open ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                aria-labelledby={`faq-button-${item.id}`}
                hidden={!open}
                className="px-5 pb-4 text-[13px] leading-relaxed text-muted"
              >
                {pick(item.a)}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
