import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Reveal } from './Reveal';

const FAQS = [
  {
    q: 'Do I have to sign a contract?',
    a: 'Nope. Every plan is month-to-month, and you can pause or cancel from your account in about ten seconds. We would rather earn it every mow than lock you in.',
  },
  {
    q: 'Do I need to be home during the mow?',
    a: 'No. As long as we can access the yard, we handle everything. You get a photo of the finished lawn so you can admire it from wherever you are.',
  },
  {
    q: 'What if it rains on my mow day?',
    a: 'We shift you to the next dry day — usually within 24–48 hours. Your weekly schedule stays on track, and you never pay for a mow that did not happen.',
  },
  {
    q: 'What do you do with the clippings?',
    a: 'Your call. We can mulch them back into the lawn (free nutrients, great for grass health) or bag them and take them away. Just tell us your preference when you book.',
  },
  {
    q: 'How do I pay?',
    a: 'A card on file, charged after each mow. No invoices to chase, no checks to mail, no envelope of cash under the doormat.',
  },
  {
    q: 'What if I am not happy with a mow?',
    a: 'Tell us within 48 hours and we come back and make it right, free. We mow for perfectionists, so this rarely comes up — but the guarantee always stands.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-offwhite py-20 sm:py-28">
      <Reveal className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-14">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Mow questions?
          </h2>
          <p className="mt-4 text-lg text-charcoal/60">
            We have mow answers. (Sorry. We had to.)
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border bg-white transition-all duration-200 ${
                  open ? 'border-pine/25 shadow-soft' : 'border-charcoal/[0.07] hover:border-charcoal/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-charcoal">
                    {faq.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      open ? 'bg-pine text-white' : 'bg-offwhite text-charcoal'
                    }`}
                  >
                    {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-charcoal/60">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
