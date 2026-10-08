import { Check, Scissors, Repeat, TreePine } from 'lucide-react';
import { Reveal } from './Reveal';

const PLANS = [
  {
    name: 'The Trim',
    tagline: 'Mow basics, done right',
    icon: Scissors,
    price: 35,
    cadence: 'per visit · weekly',
    features: [
      'Weekly mowing',
      'Clippings bagged or mulched',
      'Hard surfaces blown clean',
      'Photo report after every mow',
    ],
    highlight: false,
  },
  {
    name: 'The Regular',
    tagline: 'The neighborhood favorite',
    icon: Repeat,
    price: 55,
    cadence: 'per visit · weekly',
    features: [
      'Everything in The Trim',
      'Crisp edging every visit',
      'Monthly weed patrol',
      'Driveway & walkway cleanup',
      'Priority scheduling',
    ],
    highlight: true,
  },
  {
    name: 'The Whole Yard',
    tagline: 'Zero yard thoughts, ever',
    icon: TreePine,
    price: 89,
    cadence: 'per visit · weekly',
    features: [
      'Everything in The Regular',
      'Leaf cleanup in fall',
      'Quarterly fertilizing',
      'Shrub & hedge touch-ups',
      'Same-day storm cleanup',
    ],
    highlight: false,
  },
];

export function Plans() {
  return (
    <section id="plans" className="bg-offwhite py-20 sm:py-28">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 max-w-2xl sm:mb-16">
          <span className="eyebrow">Plans &amp; pricing</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Simple plans. <span className="text-pine">Zero contracts.</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/60">
            Every plan is month-to-month. Pause it, cancel it, whatever — we'd rather earn it every
            mow than lock you in.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delayMs={i * 120} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-4xl p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-8 ${
                  plan.highlight
                    ? 'bg-pine text-white shadow-lifted'
                    : 'card hover:shadow-lifted'
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3.5 left-8 rounded-full bg-sunlight px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wide text-charcoal">
                    Most popular
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      plan.highlight ? 'bg-white/10 text-sunlight' : 'bg-moss-pale text-pine'
                    }`}
                  >
                    <plan.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      {plan.name}
                    </h3>
                    <p className={`text-sm ${plan.highlight ? 'text-white/60' : 'text-charcoal/55'}`}>
                      {plan.tagline}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-baseline gap-1.5">
                  <span className="font-display text-5xl font-bold tracking-tight">
                    ${plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? 'text-white/50' : 'text-charcoal/45'}`}>
                    {plan.cadence}
                  </span>
                </div>

                <ul className="mt-7 flex flex-1 flex-col gap-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          plan.highlight ? 'bg-white/10 text-sunlight' : 'bg-moss-pale text-pine'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span
                        className={`text-[15px] ${
                          plan.highlight ? 'text-white/80' : 'text-charcoal/75'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#book"
                  className={`mt-9 inline-flex w-full items-center justify-center rounded-full px-6 py-3 font-display text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                    plan.highlight
                      ? 'bg-white text-charcoal hover:shadow-lifted'
                      : 'bg-pine text-white hover:bg-pine-dark'
                  }`}
                >
                  Choose {plan.name.replace('The ', '')}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
