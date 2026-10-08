import { IMAGES } from '@/data/images';
import { Reveal } from './Reveal';

const STEPS = [
  {
    n: '01',
    title: 'Book',
    img: IMAGES.bookStep,
    alt: 'Homeowner preparing for a lawn service visit',
    blurb:
      'Pick a plan and a day. Takes 60 seconds — no site visit, no quote appointment, no paperwork.',
  },
  {
    n: '02',
    title: 'We mow',
    img: IMAGES.mowStep,
    alt: 'Crew member mowing a lawn with a push mower',
    blurb:
      'Our crew arrives on your day, mows, edges, and blows everything clean. You don\'t even need to be home.',
  },
  {
    n: '03',
    title: 'You relax',
    img: IMAGES.relaxStep,
    alt: 'Backyard with a hammock at sunset',
    blurb:
      'A photo of your finished lawn lands in your inbox. Weekend officially reclaimed — every week.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 max-w-2xl sm:mb-16">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Three steps. Zero stress.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/60">
            From signup to fresh-cut lawn, the whole thing runs itself. You just pick the day.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delayMs={i * 120} className="h-full">
              <div className="group h-full">
                <div className="relative aspect-[4/3] overflow-hidden rounded-4xl shadow-soft">
                  <img
                    src={step.img}
                    alt={step.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 font-display text-xs font-bold tracking-widest text-charcoal backdrop-blur-sm">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-charcoal/60">{step.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
