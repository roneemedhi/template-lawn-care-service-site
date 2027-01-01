import { useMemo, useState } from 'react';
import { Check, Leaf, Ruler, Scissors, Sparkles, TreePine } from 'lucide-react';
import { IMAGES } from '@/data/images';
import { Reveal } from './Reveal';

const SIZES = [
  { id: 'small', label: 'Small', hint: 'Up to 2,500 sq ft', base: 35, icon: Ruler },
  { id: 'medium', label: 'Medium', hint: '2,500 – 6,000 sq ft', base: 50, icon: Leaf },
  { id: 'large', label: 'Large', hint: '6,000+ sq ft or jungle', base: 75, icon: TreePine },
] as const;

const FREQUENCIES = [
  { id: 'weekly', label: 'Weekly', hint: 'Best value', multiplier: 1 },
  { id: 'biweekly', label: 'Bi-weekly', hint: 'Every other visit', multiplier: 1.2 },
  { id: 'onetime', label: 'One-time', hint: 'No strings', multiplier: 1.6 },
] as const;

const ADD_ONS = [
  { id: 'edging', label: 'Crisp edging', price: 10, icon: Scissors },
  { id: 'leaves', label: 'Leaf cleanup', price: 15, icon: Leaf },
  { id: 'fertilizing', label: 'Fertilizing', price: 20, icon: Sparkles },
] as const;

type SizeId = (typeof SIZES)[number]['id'];
type FreqId = (typeof FREQUENCIES)[number]['id'];
type AddOnId = (typeof ADD_ONS)[number]['id'];

export function QuoteCalculator() {
  const [size, setSize] = useState<SizeId>('medium');
  const [frequency, setFrequency] = useState<FreqId>('weekly');
  const [addOns, setAddOns] = useState<AddOnId[]>([]);

  const total = useMemo(() => {
    const sizeBase = SIZES.find((s) => s.id === size)!.base;
    const freq = FREQUENCIES.find((f) => f.id === frequency)!.multiplier;
    const extras = addOns.reduce((sum, id) => sum + (ADD_ONS.find((a) => a.id === id)!.price), 0);
    // Clamp explained: estimate is limited to $0-$1,000,000 per visit so
    // edited template prices can never show NaN, Infinity or a wild total.
    const raw = Math.round(sizeBase * freq + extras);
    return Math.min(1000000, Math.max(0, Number.isFinite(raw) ? raw : 0));
  }, [size, frequency, addOns]);

  const toggleAddOn = (id: AddOnId) => {
    setAddOns((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  const tileClasses = (active: boolean) =>
    `rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5 ${
      active
        ? 'border-pine bg-pine/[0.04] ring-2 ring-pine/15'
        : 'border-charcoal/10 bg-white hover:border-charcoal/25 hover:shadow-soft'
    }`;

  return (
    <section id="quote" className="bg-white py-20 sm:py-28">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <span className="eyebrow">Instant quote</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            What's your lawn worth?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/60">
            Three quick questions, one honest number. No email required, no sales call, no mow
            funny business.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr]">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-col gap-8">
              <fieldset>
                <legend className="mb-4 font-display text-base font-semibold text-charcoal">
                  1. Lawn size
                </legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {SIZES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSize(s.id)}
                      className={tileClasses(size === s.id)}
                    >
                      <s.icon
                        className={`h-5 w-5 ${size === s.id ? 'text-pine' : 'text-charcoal/35'}`}
                      />
                      <span className="mt-2 block font-display text-base font-semibold text-charcoal">
                        {s.label}
                      </span>
                      <span className="text-sm text-charcoal/50">{s.hint}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-4 font-display text-base font-semibold text-charcoal">
                  2. How often?
                </legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {FREQUENCIES.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFrequency(f.id)}
                      className={tileClasses(frequency === f.id)}
                    >
                      <span className="mt-2 block font-display text-base font-semibold text-charcoal">
                        {f.label}
                      </span>
                      <span className="text-sm text-charcoal/50">{f.hint}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-4 font-display text-base font-semibold text-charcoal">
                  3. Add-ons
                </legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {ADD_ONS.map((a) => {
                    const active = addOns.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAddOn(a.id)}
                        className={tileClasses(active)}
                      >
                        <span className="flex items-center justify-between">
                          <a.icon
                            className={`h-5 w-5 ${active ? 'text-pine' : 'text-charcoal/35'}`}
                          />
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                              active
                                ? 'border-pine bg-pine text-white'
                                : 'border-charcoal/20 bg-white'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                        </span>
                        <span className="mt-2 block font-display text-base font-semibold text-charcoal">
                          {a.label}
                        </span>
                        <span className="text-sm text-charcoal/50">+${a.price} per visit</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-4xl bg-pine-deeper shadow-lifted">
              <img
                src={IMAGES.quoteSide}
                alt="Lawn mower cutting fresh grass"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-pine-deeper/95" />

              <div className="relative px-7 pb-8 pt-9 text-center">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/50">
                  Your estimate
                </p>
                <p className="mt-3 font-display text-6xl font-bold tracking-tight text-white sm:text-7xl">
                  ${total}
                </p>
                <p className="mt-1.5 text-sm text-white/60">
                  per visit · {FREQUENCIES.find((f) => f.id === frequency)!.label.toLowerCase()}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/15 pt-6 text-left text-sm text-white/70">
                  <div className="flex justify-between">
                    <span>Base ({SIZES.find((s) => s.id === size)!.label.toLowerCase()} lawn)</span>
                    <span className="font-medium text-white">
                      $
                      {Math.round(
                        SIZES.find((s) => s.id === size)!.base *
                          FREQUENCIES.find((f) => f.id === frequency)!.multiplier
                      )}
                    </span>
                  </div>
                  {addOns.map((id) => {
                    const a = ADD_ONS.find((x) => x.id === id)!;
                    return (
                      <div key={id} className="flex justify-between">
                        <span>{a.label}</span>
                        <span className="font-medium text-white">+${a.price}</span>
                      </div>
                    );
                  })}
                </div>

                <a href="#book" className="btn-light mt-7 w-full">
                  Lock in this price
                </a>
                <p className="mt-4 text-xs leading-relaxed text-white/40">
                  Estimates are exact for standard lots and limited to $0-$1,000,000 per visit. Odd-shaped jungle? We'll quote it fair.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
