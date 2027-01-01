import { ArrowRight } from 'lucide-react';
import { IMAGES } from '@/data/images';

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden bg-pine-deeper">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={IMAGES.heroLawn}
          alt="Two-story suburban home with a manicured front lawn"
          className="h-full w-full animate-ken-burns object-cover"
        />
      </div>
      <div className="dark-overlay" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-32 sm:px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center [&>div]:justify-center">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.18em] text-sunlight">
            Weekly mowing from $35 · No contracts
          </p>

          <h1
            className="animate-fade-up mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '100ms' }}
          >
            Mow problems.
            <br />
            Just a great lawn.
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
            style={{ animationDelay: '200ms' }}
          >
            No hassle. A crew you can trust, a lawn your
            neighbors will notice, and your weekends back.
          </p>

          <div
            className="animate-fade-up mt-9 flex w-full max-w-sm flex-col gap-3 sm:flex-row [&>a]:w-full"
            style={{ animationDelay: '300ms' }}
          >
            <a href="#quote" className="btn-primary !bg-moss hover:!bg-pine">
              Get a quote
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#plans" className="btn-ghost">
              See plans
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
          Scroll
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
