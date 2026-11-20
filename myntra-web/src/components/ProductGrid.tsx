import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, cols }: { products: Product[]; cols?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 md:grid-cols-3 ${cols ?? 'lg:grid-cols-4 xl:grid-cols-5'}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export function SectionHeader({ title, subtitle, link }: { title: string; subtitle?: string; link?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
      </div>
      {link && (
        <Link to={link} className="text-sm font-semibold text-brand-pink hover:underline">
          View All
        </Link>
      )}
    </div>
  );
}
