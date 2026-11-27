import { ArrowRight } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section
      id="collections"
      aria-labelledby="promo-heading"
      className="mx-auto max-w-shell scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16 lg:px-10"
    >
      <div className="grid overflow-hidden rounded-2xl bg-brand-dark shadow-soft lg:grid-cols-2">
        <div className="relative flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:px-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.22),transparent_60%)]"
          />
          <div className="relative">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-white/80 sm:text-[11px]">
              Limited Time Offer
            </p>
            <h2
              id="promo-heading"
              className="mt-4 max-w-md text-balance font-serif text-3xl leading-[1.12] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Up to 30% Off on Best Sellers
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80 sm:text-base">
              Glow more, spend less.
              <br />
              Treat your skin today!
            </p>
            <a
              href="#best-sellers"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-lg bg-white px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-plum shadow-card transition duration-200 hover:bg-blush focus-visible:ring-offset-brand-dark"
            >
              Shop the Sale
              <ArrowRight
                className="h-4 w-4 transition duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="relative min-h-[240px] sm:min-h-[300px] lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80"
            alt="Brightening Body Lotion styled on a wooden table with eucalyptus sprigs"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
