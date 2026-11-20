import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroCarousel from '@/components/HeroCarousel';
import ProductCard from '@/components/ProductCard';
import { SectionHeader } from '@/components/ProductGrid';
import { CATEGORIES, TRENDING_BRANDS, DEAL_BANNERS, PRODUCTS } from '@/data/products';

export default function HomePage() {
  const trending = PRODUCTS.filter((p) => p.trending).slice(0, 10);
  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 10);
  const deals = PRODUCTS.filter((p) => p.dealOfDay).slice(0, 10);
  const recommended = [...PRODUCTS].sort(() => 0.5 - Math.random()).slice(0, 10);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="mx-auto max-w-[1400px] px-4 pt-4">
        <HeroCarousel />
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10">
        <SectionHeader title="Shop By Category" subtitle="Curated edits for every mood" />
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link key={c.label} to={c.link} className="group relative overflow-hidden rounded-lg bg-ink-100">
              <div className="aspect-[5/6] overflow-hidden">
                <img src={c.image} alt={c.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-2 left-0 right-0 text-center text-sm font-bold uppercase tracking-wide text-white drop-shadow">
                {c.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Deal banners row */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10">
        <SectionHeader title="Deals You Can't Miss" link="/catalogue/men" />
        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
          {DEAL_BANNERS.map((d, i) => (
            <Link
              key={i}
              to={d.link}
              className={`flex min-w-[180px] flex-col justify-between rounded-xl bg-gradient-to-br ${d.gradient} p-5 transition-transform hover:scale-[1.02] sm:min-w-[220px]`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-700">{d.subtitle}</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-ink-900">{d.title}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-brand-pink">
                Shop Now <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Brands */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10">
        <SectionHeader title="Trending Brands" subtitle="The labels everyone's loving right now" />
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
          {TRENDING_BRANDS.map((b) => (
            <Link
              key={b.name}
              to={`/search?q=${encodeURIComponent(b.name)}`}
              className="group flex shrink-0 flex-col items-center"
            >
              <div className="h-32 w-28 overflow-hidden rounded-lg bg-ink-100 sm:h-40 sm:w-36">
                <img src={b.image} alt={b.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <span className="mt-2 text-sm font-bold text-ink-900">{b.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals of the Day */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10">
        <SectionHeader title="Deals of the Day" subtitle="Fresh picks at jaw-dropping prices" link="/catalogue/women" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {deals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10">
        <SectionHeader title="Bestsellers" subtitle="Most-loved by shoppers" link="/catalogue/men" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10">
        <SectionHeader title="Trending Now" subtitle="What's hot this season" link="/catalogue/genz" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10 pb-4">
        <SectionHeader title="Recommended For You" subtitle="Handpicked based on what's trending" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
