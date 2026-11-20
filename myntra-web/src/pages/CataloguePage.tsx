import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS, allBrands, allCategories, allSizes } from '@/data/products';
import type { Product } from '@/types';

const SORTS = [
  { id: 'popular', label: 'Popularity' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
  { id: 'discount', label: 'Discount' },
  { id: 'new', label: 'Newest First' },
] as const;

type SortId = (typeof SORTS)[number]['id'];

const GENDER_LABEL: Record<string, string> = {
  men: 'Men', women: 'Women', kids: 'Kids', home: 'Home & Living', beauty: 'Beauty', genz: 'Gen Z',
};

export default function CataloguePage() {
  const { gender } = useParams();
  const base = useMemo(() => {
    if (!gender || gender === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.gender === gender);
  }, [gender]);

  const [brands, setBrands] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [minDiscount, setMinDiscount] = useState(0);
  const [sort, setSort] = useState<SortId>('popular');
  const [showFilters, setShowFilters] = useState(false);

  const brandList = useMemo(() => allBrands(gender as Product['gender']), [gender]);
  const catList = useMemo(() => allCategories(gender as Product['gender']), [gender]);
  const sizeList = useMemo(() => allSizes(gender as Product['gender']), [gender]);
  const priceCap = Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 1000) * 1000;

  const toggle = (arr: string[], v: string, set: React.Dispatch<React.SetStateAction<string[]>>) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const filtered = useMemo(() => {
    let list = base.filter((p) => {
      if (brands.length && !brands.includes(p.brand)) return false;
      if (categories.length && !categories.includes(p.category)) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      if (maxPrice && p.price > maxPrice) return false;
      if (p.discount < minDiscount) return false;
      return true;
    });
    switch (sort) {
      case 'price-low': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-high': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'discount': list = [...list].sort((a, b) => b.discount - a.discount); break;
      case 'new': list = [...list].reverse(); break;
      default: break;
    }
    return list;
  }, [base, brands, categories, sizes, maxPrice, minDiscount, sort]);

  const activeCount = brands.length + categories.length + sizes.length + (maxPrice ? 1 : 0) + (minDiscount ? 1 : 0);
  const clearAll = () => { setBrands([]); setCategories([]); setSizes([]); setMaxPrice(0); setMinDiscount(0); };

  const FilterPanel = (
    <div className="space-y-6">
      <FilterGroup title="Category">
        {catList.map((c) => (
          <Checkbox key={c} label={c} checked={categories.includes(c)} onChange={() => toggle(categories, c, setCategories)} />
        ))}
      </FilterGroup>
      <FilterGroup title="Brand">
        {brandList.map((b) => (
          <Checkbox key={b} label={b} checked={brands.includes(b)} onChange={() => toggle(brands, b, setBrands)} />
        ))}
      </FilterGroup>
      <FilterGroup title="Price">
        <div className="px-1">
          <input
            type="range" min={0} max={priceCap} step={500} value={maxPrice || priceCap}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-brand-pink"
          />
          <div className="mt-1 flex justify-between text-xs text-ink-500">
            <span>Rs. 0</span>
            <span>Rs. {maxPrice ? maxPrice.toLocaleString('en-IN') : priceCap.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </FilterGroup>
      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2">
          {sizeList.map((s) => (
            <button
              key={s}
              onClick={() => toggle(sizes, s, setSizes)}
              className={`min-w-10 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${sizes.includes(s) ? 'border-brand-pink bg-brand-pinkSoft text-brand-pink' : 'border-ink-200 text-ink-700 hover:border-ink-500'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup title="Discount">
        {[10, 20, 30, 40, 50, 60].map((d) => (
          <Checkbox
            key={d}
            label={`${d}% and above`}
            checked={minDiscount === d}
            onChange={() => setMinDiscount(minDiscount === d ? 0 : d)}
          />
        ))}
      </FilterGroup>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-4">
      {/* breadcrumb + header */}
      <div className="mb-3">
        <p className="text-xs text-ink-500">Home / <span className="text-ink-700">{GENDER_LABEL[gender ?? 'all'] ?? 'All'} Products</span></p>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink-900">
          {GENDER_LABEL[gender ?? 'all'] ?? 'All'} Products
          <span className="ml-2 text-sm font-medium text-ink-500">({filtered.length} items)</span>
        </h1>
      </div>

      <div className="flex gap-5">
        {/* sidebar filters - desktop */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-32 rounded-lg border border-ink-200 bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wide">Filters</span>
              {activeCount > 0 && (
                <button onClick={clearAll} className="text-xs font-semibold text-brand-pink hover:underline">Clear All</button>
              )}
            </div>
            {FilterPanel}
          </div>
        </aside>

        {/* products */}
        <div className="min-w-0 flex-1">
          {/* sort + mobile filter toggle */}
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-ink-200 bg-white px-4 py-2.5">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-ink-700 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
              {activeCount > 0 && <span className="rounded-full bg-brand-pink px-1.5 text-xs text-white">{activeCount}</span>}
            </button>
            <div className="hidden text-sm font-bold uppercase tracking-wide text-ink-700 lg:block">Sort By</div>
            <div className="flex flex-wrap gap-1.5">
              {SORTS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSort(s.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${sort === s.id ? 'bg-ink-900 text-white' : 'border border-ink-200 text-ink-700 hover:border-ink-500'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="grid place-items-center rounded-lg border border-dashed border-ink-200 py-20 text-center">
              <p className="text-lg font-bold text-ink-900">No products found</p>
              <p className="mt-1 text-sm text-ink-500">Try adjusting your filters.</p>
              <button onClick={clearAll} className="btn-primary mt-4">Clear Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] animate-slide-up overflow-y-auto rounded-t-2xl bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-lg font-bold">Filters</span>
              <div className="flex items-center gap-3">
                {activeCount > 0 && <button onClick={clearAll} className="text-sm font-semibold text-brand-pink">Clear All</button>}
                <button onClick={() => setShowFilters(false)}><X className="h-6 w-6 text-ink-700" /></button>
              </div>
            </div>
            {FilterPanel}
            <button onClick={() => setShowFilters(false)} className="btn-primary mt-6 w-full">
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-ink-100 pb-4">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between text-sm font-bold uppercase tracking-wide text-ink-900">
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange} className="flex w-full items-center gap-2.5 text-left text-sm text-ink-700">
      <span className={`grid h-4 w-4 place-items-center rounded border transition ${checked ? 'border-brand-pink bg-brand-pink text-white' : 'border-ink-300'}`}>
        {checked && <span className="text-[10px]">✓</span>}
      </span>
      {label}
    </button>
  );
}
