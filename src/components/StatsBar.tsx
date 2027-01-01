import { Home, Star, ThumbsUp } from 'lucide-react';
import { CountUp } from './CountUp';
import { IMAGES } from '@/data/images';

const STATS = [
  { icon: Home, value: 12480, suffix: '+', label: 'Lawns mowed' },
  { icon: Star, value: 2300, suffix: '+', label: '5-star reviews' },
  { icon: ThumbsUp, value: 11, suffix: '', label: 'Neighborhoods served' },
];

export function StatsBar() {
  return (
    <section className="relative overflow-hidden bg-pine-deeper py-20 sm:py-24">
      <img
        src={IMAGES.statsBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-pine-deeper/95" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 text-center sm:grid-cols-3 sm:px-6">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-2">
            <span className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              <stat.icon className="h-5 w-5 text-sunlight" />
            </span>
            <span className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </span>
            <span className="text-sm font-medium uppercase tracking-[0.14em] text-white/55">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
