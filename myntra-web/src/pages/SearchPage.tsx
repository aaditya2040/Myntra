import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/data/products';

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get('q') ?? '').toLowerCase().trim();

  const results = useMemo(() => {
    if (!q) return [];
    return PRODUCTS.filter((p) =>
      [p.title, p.brand, p.category, p.subCategory, p.gender, ...p.tags]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [q]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6">
      <p className="text-xs text-ink-500"><Link to="/" className="hover:underline">Home</Link> / Search</p>
      <h1 className="mt-1 font-display text-2xl font-bold text-ink-900">
        Search Results for &ldquo;{q}&rdquo;
        <span className="ml-2 text-sm font-medium text-ink-500">({results.length} items)</span>
      </h1>

      {results.length === 0 ? (
        <div className="grid place-items-center rounded-lg border border-dashed border-ink-200 py-20 text-center">
          <p className="text-lg font-bold text-ink-900">No products found</p>
          <p className="mt-1 text-sm text-ink-500">We couldn&apos;t find anything matching your search.</p>
          <Link to="/" className="btn-primary mt-4">Continue Shopping</Link>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
