import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_BANNERS } from '@/data/products';

export default function HeroCarousel() {
  const [idx, setIdx] = useState(0);
  const n = HERO_BANNERS.length;

  const go = useCallback((d: number) => setIdx((i) => (i + d + n) % n), [n]);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % n), 5000);
    return () => clearInterval(t);
  }, [n]);

  return (
    <div className="relative h-[280px] overflow-hidden rounded-xl sm:h-[360px] lg:h-[440px]">
      {HERO_BANNERS.map((b, i) => (
        <div
          key={b.id}
          className={`absolute inset-0 bg-gradient-to-br ${b.gradient} transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className="relative flex h-full flex-col items-start justify-center px-8 md:px-16 lg:px-24">
            <div className="max-w-xl text-white drop-shadow">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-white/80">{b.subtitle}</p>
              <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">{b.title}</h1>
              <Link
                to={b.link}
                className="mt-6 inline-flex items-center rounded-md bg-white px-7 py-3 text-sm font-bold uppercase tracking-wide text-ink-900 transition-transform hover:scale-105"
              >
                {b.cta}
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={() => go(-1)}
        aria-label="Previous"
        className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink-900 backdrop-blur transition hover:bg-white"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={() => go(1)}
        aria-label="Next"
        className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink-900 backdrop-blur transition hover:bg-white"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {HERO_BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-white' : 'w-2 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}
