import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import type { Product } from '@/types';
import { useStore } from '@/store/StoreContext';

export default function ProductCard({ product }: { product: Product }) {
  const { isWishlisted, toggleWishlist } = useStore();
  const wished = isWishlisted(product.id);

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-lg bg-white transition-shadow hover:shadow-cardHover"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-100">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.discount >= 50 && (
          <span className="absolute left-0 top-0 rounded-br-md bg-brand-pink px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            {product.discount}% Off
          </span>
        )}
        <button
          type="button"
          aria-label="Toggle wishlist"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-all hover:bg-white"
        >
          <Heart className={`h-5 w-5 ${wished ? 'fill-brand-pink text-brand-pink' : 'text-ink-500'}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-2 py-2.5">
        <h3 className="text-sm font-bold text-ink-900">{product.brand}</h3>
        <p className="line-clamp-1 text-xs text-ink-500">{product.title}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-semibold text-ink-900">Rs. {product.price.toLocaleString('en-IN')}</span>
          <span className="price-strike">{product.mrp.toLocaleString('en-IN')}</span>
          <span className="price-discount">({product.discount}% OFF)</span>
        </div>
        <div className="mt-1 flex items-center gap-1 text-xs text-ink-500">
          <Star className="h-3.5 w-3.5 fill-success text-success" />
          <span className="font-semibold text-ink-700">{product.rating}</span>
          <span>| {product.ratingCount.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </Link>
  );
}
