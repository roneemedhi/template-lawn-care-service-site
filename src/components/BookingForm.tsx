import { useState, type FormEvent } from 'react';
import { CheckCircle2, PartyPopper } from 'lucide-react';
import { IMAGES } from '@/data/images';
import { Reveal } from './Reveal';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const PLANS = ['The Trim', 'The Regular', 'The Whole Yard', 'One-time mow'];

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [day, setDay] = useState(DAYS[0]);
  const [plan, setPlan] = useState(PLANS[1]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="book" className="relative overflow-hidden bg-pine-deeper py-20 sm:py-28">
      <img
        src={IMAGES.bookingBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-pine-deeper/85" />

      <Reveal className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-12 text-center sm:mb-14">
          <span className="eyebrow !text-sunlight">Book a mow</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Your lawn's next chapter starts here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/65">
            Tell us where and when. We confirm your first mow within one business hour.
          </p>
        </div>

        <div className="rounded-4xl bg-white p-7 shadow-lifted sm:p-10">
          {submitted ? (
            <div className="animate-fade-up flex flex-col items-center px-2 py-10 text-center sm:py-12">
              <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-moss-pale">
                <PartyPopper className="h-8 w-8 text-pine" />
              </span>
              <h3 className="font-display text-3xl font-bold tracking-tight text-charcoal">
                You're on the schedule, {name.split(' ')[0] || 'neighbor'}!
              </h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-charcoal/60">
                We'll confirm <span className="font-semibold text-charcoal">{plan}</span> for{' '}
                <span className="font-semibold text-charcoal">{day}</span>s at{' '}
                <span className="font-semibold text-charcoal">{address || 'your place'}</span>{' '}
                shortly. Until then, enjoy your weekend — mow worries.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-secondary mt-9"
              >
                Book another lawn
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label htmlFor="name" className="field-label">
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Greenfield"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="address" className="field-label">
                  Lawn address
                </label>
                <input
                  id="address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="1420 Clover Lane, Maple Heights"
                  className="field"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="day" className="field-label">
                    Preferred day
                  </label>
                  <select id="day" value={day} onChange={(e) => setDay(e.target.value)} className="field">
                    {DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="plan" className="field-label">
                    Plan
                  </label>
                  <select
                    id="plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="field"
                  >
                    {PLANS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary mt-1 w-full">
                <CheckCircle2 className="h-4 w-4" />
                Book my mow
              </button>

              <p className="text-center text-sm text-charcoal/50">
                No card needed to book. No contract, no catch.
              </p>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
