import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { getProduct } from '@/data/products';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToBag } = useStore();
  const items = wishlist.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => !!p);

  if (items.length === 0) {
    return (
      <div className="mx-auto grid max-w-md place-items-center px-4 py-24 text-center">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-brand-pinkSoft">
          <Heart className="h-10 w-10 text-brand-pink" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold">Your wishlist is empty</h1>
        <p className="mt-2 text-sm text-ink-500">Save your favourite items here so you can find them easily later.</p>
        <Link to="/" className="btn-primary mt-6">Discover Products</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 animate-fade-in">
      <h1 className="mb-5 font-display text-2xl font-bold">My Wishlist <span className="text-base font-medium text-ink-500">({items.length} items)</span></h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((p) => (
          <div key={p.id} className="group flex flex-col overflow-hidden rounded-lg bg-white transition-shadow hover:shadow-cardHover">
            <Link to={`/product/${p.id}`} className="relative aspect-[4/5] overflow-hidden bg-ink-100">
              <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </Link>
            <div className="flex flex-1 flex-col px-2 py-2.5">
              <p className="text-sm font-bold">{p.brand}</p>
              <p className="line-clamp-1 text-xs text-ink-500">{p.title}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="text-sm font-semibold">Rs. {p.price.toLocaleString('en-IN')}</span>
                <span className="price-strike">{p.mrp.toLocaleString('en-IN')}</span>
              </div>
              <div className="mt-2.5 flex gap-2">
                <button
                  onClick={() => addToBag(p.id, p.sizes[0])}
                  className="flex flex-1 items-center justify-center gap-1 rounded-md bg-brand-pink px-2 py-2 text-xs font-bold uppercase text-white transition hover:bg-brand-pinkDark"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(p.id)}
                  className="grid h-9 w-9 place-items-center rounded-md border border-ink-200 text-ink-500 transition hover:border-error hover:text-error"
                  aria-label="Remove from wishlist"
                >
                  <Heart className="h-4 w-4 fill-brand-pink text-brand-pink" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
