import { Star } from 'lucide-react';
import { IMAGES } from '@/data/images';
import { Reveal } from './Reveal';

const REVIEWS = [
  {
    name: 'Dana R.',
    hood: 'Maple Heights',
    text: 'My lawn used to be a rumor. Now it is the best one on the block. Zero mow regrets.',
    avatar: IMAGES.avatars[0],
  },
  {
    name: 'Marcus T.',
    hood: 'Riverton',
    text: 'They text a photo when they are done. My lawn looks like a baseball outfield. Obsessed.',
    avatar: IMAGES.avatars[1],
  },
  {
    name: 'Priya S.',
    hood: 'Cedar Grove',
    text: 'Booked on a Tuesday, mowed by Friday. I have my weekends back. Ten out of ten.',
    avatar: IMAGES.avatars[2],
  },
  {
    name: 'Joel K.',
    hood: 'Maple Heights',
    text: 'The edging is criminally good. My neighbor asked if I hired a landscaper. I did. This one.',
    avatar: IMAGES.avatars[3],
  },
  {
    name: 'Alicia M.',
    hood: 'Fox Hollow',
    text: 'No contracts and they actually show up when they say they will. Revolutionary concept.',
    avatar: IMAGES.avatars[4],
  },
  {
    name: 'Sam W.',
    hood: 'Riverton',
    text: 'I used to spend Saturdays sweating behind a mower. Now I spend them on a patio.',
    avatar: IMAGES.avatars[5],
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-sunlight text-sunlight" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-offwhite py-20 sm:py-28">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 max-w-2xl sm:mb-16">
          <span className="eyebrow">Reviews</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Neighbors mow impressed.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/60">
            Real words from real customers with very real lawns.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} delayMs={(i % 3) * 100} className="h-full">
              <figure className="card flex h-full flex-col gap-4 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted">
                <Stars />
                <blockquote className="flex-1 leading-relaxed text-charcoal/75">
                  "{review.text}"
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-charcoal/[0.06] pt-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="h-11 w-11 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-charcoal">
                      {review.name}
                    </p>
                    <p className="text-xs text-charcoal/50">{review.hood}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
