import { IMAGES } from '@/data/images';
import { Reveal } from './Reveal';

const CAPTIONS = [
  'Maple Heights · weekly plan',
  'Riverton · The Whole Yard',
  'Cedar Grove · weekly plan',
  'Birchwood · The Regular',
  'Fox Hollow · weekly plan',
  'Old Mill District · The Whole Yard',
  'Maple Heights · The Regular',
  'Cedar Grove · weekly plan',
  'Riverton · weekly plan',
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 max-w-2xl sm:mb-16">
          <span className="eyebrow">Gallery</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Fresh cuts, mow proof.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal/60">
            Real lawns from this season's routes. Every photo is a yard we service weekly.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {IMAGES.gallery.map((src, i) => (
            <Reveal key={src} delayMs={(i % 4) * 80}>
              <figure className="group relative aspect-square overflow-hidden rounded-3xl shadow-soft">
                <img
                  src={src}
                  alt={CAPTIONS[i]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3.5 pt-10 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {CAPTIONS[i]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
