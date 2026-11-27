import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from '../data/slides';

const AUTOPLAY_MS = 6000;

export default function HeroCarousel() {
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
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={handleKeyDown}
      className="relative scroll-mt-24 overflow-hidden bg-blush"
    >
      {/* Pastel backdrop with soft window light falling across it */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blush-light via-blush to-blush-deep/80" />
        <div className="hero-beams absolute inset-0" />
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-shell px-5 pb-36 pt-10 sm:px-8 sm:pb-40 sm:pt-14 lg:px-10 lg:pb-44 lg:pt-16">
        <div key={index} className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <p
              className="inline-flex animate-fade-up items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.34em] text-brand-dark sm:text-[11px]"
              style={{ animationDelay: '0ms' }}
            >
              <span aria-hidden="true" className="hidden h-px w-8 bg-brand/50 sm:block" />
              {slide.eyebrow}
            </p>

            <h1
              className="mt-5 animate-fade-up text-balance font-serif text-[2.5rem] leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[3.9rem] xl:text-[4.4rem]"
              style={{ animationDelay: '70ms' }}
            >
              {slide.title[0]}
              <span className="block">{slide.title[1]}</span>
            </h1>

            <p
              className="mx-auto mt-5 max-w-sm animate-fade-up text-pretty text-sm leading-relaxed text-ink/70 sm:text-base lg:mx-0"
              style={{ animationDelay: '140ms' }}
            >
              {slide.subtitle}
            </p>

            <div
              className="mt-8 animate-fade-up"
              style={{ animationDelay: '200ms' }}
            >
              <a
                href="#best-sellers"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-brand px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-soft transition duration-200 hover:bg-brand-dark hover:shadow-lift active:scale-[0.99]"
              >
                Shop Now
                <ArrowRight
                  className="h-4 w-4 transition duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-t-[12rem] rounded-b-[2.5rem] bg-white/30 blur-2xl"
            />
            <img
              src={slide.image}
              alt={slide.alt}
              width={1000}
              height={1250}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="relative aspect-[4/5] w-full animate-fade-in rounded-t-[10rem] rounded-b-2xl object-cover shadow-lift ring-1 ring-white/60"
            />
          </div>
        </div>

        {/* Desktop arrows */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-plum shadow-card backdrop-blur transition duration-200 hover:bg-white hover:text-brand lg:grid"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-plum shadow-card backdrop-blur transition duration-200 hover:bg-white hover:text-brand lg:grid"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Dots + mobile arrows */}
      <div className="absolute inset-x-0 bottom-32 flex items-center justify-center gap-4 lg:bottom-36">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="grid h-8 w-8 place-items-center rounded-full border border-plum/15 bg-white/70 text-plum transition duration-200 hover:bg-white hover:text-brand lg:hidden"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((item, position) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(position)}
              aria-label={`Show slide ${position + 1}: ${item.eyebrow}`}
              aria-current={position === index ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                position === index
                  ? 'w-8 bg-brand'
                  : 'w-1.5 bg-plum/25 hover:bg-plum/45'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="grid h-8 w-8 place-items-center rounded-full border border-plum/15 bg-white/70 text-plum transition duration-200 hover:bg-white hover:text-brand lg:hidden"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
