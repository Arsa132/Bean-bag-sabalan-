import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from '../data/slides';
import { useLocale } from '../i18n/LocaleContext';

const AUTOPLAY_MS = 6000;

export default function HeroCarousel() {
  const { t, pick, num } = useLocale();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  const go = useCallback((target) => {
    setIndex(((target % slides.length) + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % slides.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    }
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label={t('hero.carousel')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={handleKeyDown}
      className="relative scroll-mt-24 overflow-hidden bg-blush"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blush-light via-blush to-blush-deep/80" />
        <div className="hero-beams absolute inset-0" />
        <div className="absolute -end-24 -top-32 h-96 w-96 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute -bottom-28 start-1/4 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-shell px-5 pb-32 pt-8 sm:px-8 sm:pb-36 sm:pt-12 lg:px-10 lg:pb-40 lg:pt-14">
        <div key={index} className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="text-center lg:text-start">
            <p
              className="inline-flex animate-fade-up items-center gap-3 text-[11px] font-semibold text-brand-dark sm:text-[12px]"
              style={{ animationDelay: '0ms' }}
            >
              <span aria-hidden="true" className="hidden h-px w-8 bg-brand/50 sm:block" />
              {t(`${slide.copyKey}.eyebrow`)}
            </p>

            <h1
              className="mx-auto mt-4 max-w-[18ch] animate-fade-up text-balance font-serif text-[2rem] leading-[1.35] tracking-tight text-ink sm:text-5xl sm:leading-[1.25] lg:mx-0 lg:text-[3.4rem] xl:text-[3.9rem]"
              style={{ animationDelay: '70ms' }}
            >
              {t(`${slide.copyKey}.title`)}
            </h1>

            <p
              className="mx-auto mt-4 max-w-md animate-fade-up text-pretty text-sm leading-relaxed text-ink/70 sm:text-base lg:mx-0"
              style={{ animationDelay: '140ms' }}
            >
              {t(`${slide.copyKey}.sub`)}
            </p>

            <div className="mt-7 animate-fade-up" style={{ animationDelay: '200ms' }}>
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-brand px-7 py-3.5 text-[12px] font-semibold text-white shadow-soft transition duration-200 hover:bg-brand-dark hover:shadow-lift active:scale-[0.99]"
              >
                {t('hero.cta')}
                <ArrowRight
                  className="h-4 w-4 transition duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[23rem] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-t-[12rem] rounded-b-[2.5rem] bg-white/30 blur-2xl"
            />
            <img
              src={slide.image}
              alt={pick(slide.alt)}
              width={1000}
              height={1250}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="relative aspect-[4/5] w-full animate-fade-in rounded-t-[10rem] rounded-b-2xl object-cover shadow-lift ring-1 ring-white/60"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label={t('hero.prev')}
          className="absolute start-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-plum shadow-card backdrop-blur transition duration-200 hover:bg-white hover:text-brand lg:grid"
        >
          <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label={t('hero.next')}
          className="absolute end-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-plum shadow-card backdrop-blur transition duration-200 hover:bg-white hover:text-brand lg:grid"
        >
          <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-28 flex items-center justify-center gap-4 lg:bottom-32">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label={t('hero.prev')}
          className="grid h-8 w-8 place-items-center rounded-full border border-plum/15 bg-white/70 text-plum transition duration-200 hover:bg-white hover:text-brand lg:hidden"
        >
          <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((item, position) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(position)}
              aria-label={`${t('hero.goto', { n: num(position + 1) })}: ${t(`${item.copyKey}.eyebrow`)}`}
              aria-current={position === index ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                position === index ? 'w-8 bg-brand' : 'w-1.5 bg-plum/25 hover:bg-plum/45'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label={t('hero.next')}
          className="grid h-8 w-8 place-items-center rounded-full border border-plum/15 bg-white/70 text-plum transition duration-200 hover:bg-white hover:text-brand lg:hidden"
        >
          <ChevronRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
