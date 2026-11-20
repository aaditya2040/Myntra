import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Truck, ShieldCheck, RotateCcw, Check } from 'lucide-react';
import { getProduct, PRODUCTS } from '@/data/products';
import { useStore } from '@/store/StoreContext';
import ProductCard from '@/components/ProductCard';
import { SectionHeader } from '@/components/ProductGrid';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = id ? getProduct(id) : undefined;
  const { addToBag, toggleWishlist, isWishlisted, addRecentlyViewed, recentlyViewed } = useStore();
  const navigate = useNavigate();

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setActiveImg(0);
      setSelectedSize(null);
      setAdded(false);
    }
    window.scrollTo(0, 0);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="grid place-items-center py-24 text-center">
        <p className="text-lg font-bold">Product not found</p>
        <Link to="/" className="btn-primary mt-4">Back to Home</Link>
      </div>
    );
  }

  const wished = isWishlisted(product.id);
  const recent = recentlyViewed.map((rid) => getProduct(rid)).filter((p): p is NonNullable<typeof p> => !!p && p.id !== product.id).slice(0, 5);
  const related = PRODUCTS.filter((p) => p.gender === product.gender && p.id !== product.id).slice(0, 10);

  const handleAddToBag = () => {
    if (!selectedSize) { setErr('Please select a size'); return; }
    addToBag(product.id, selectedSize);
    setErr('');
    setAdded(true);
    setTimeout(() => navigate('/bag'), 600);
  };

  return (
    <div className="animate-fade-in">
      {/* breadcrumb */}
      <div className="mx-auto max-w-[1400px] px-4 pt-4">
        <p className="text-xs capitalize text-ink-500">
          <Link to="/" className="hover:underline">Home</Link> /{' '}
          <Link to={`/catalogue/${product.gender}`} className="hover:underline capitalize">{product.gender}</Link> /{' '}
          <span className="text-ink-700">{product.category}</span>
        </p>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 py-6 lg:grid-cols-2">
        {/* Gallery */}
        <div className="flex flex-col gap-3 lg:flex-row-reverse">
          <div className="flex-1 overflow-hidden rounded-lg bg-ink-100">
            <img src={product.images[activeImg]} alt={product.title} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="flex gap-2 lg:flex-col">
            {product.images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`h-20 w-16 shrink-0 overflow-hidden rounded-md border-2 transition ${i === activeImg ? 'border-brand-pink' : 'border-transparent hover:border-ink-300'}`}
              >
                <img src={src} alt={`view ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:pt-2">
          <h1 className="font-display text-xl font-bold text-ink-900">{product.brand}</h1>
          <p className="mt-0.5 text-base text-ink-500">{product.title}</p>

          <div className="mt-3 flex items-center gap-3">
            <span className="flex items-center gap-1 rounded-md border border-success px-2 py-0.5 text-sm font-bold text-success">
              {product.rating} <Star className="h-3.5 w-3.5 fill-success" />
            </span>
            <span className="text-sm font-medium text-ink-500">{product.ratingCount.toLocaleString('en-IN')} ratings</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold text-ink-900">Rs. {product.price.toLocaleString('en-IN')}</span>
            <span className="price-strike text-base">{product.mrp.toLocaleString('en-IN')}</span>
            <span className="price-discount text-base">({product.discount}% OFF)</span>
          </div>
          <p className="mt-1 text-xs font-medium text-success">inclusive of all taxes</p>

          {/* Size */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wide text-ink-900">Select Size</span>
              <button className="text-sm font-semibold text-brand-pink hover:underline">Size Chart</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => { setSelectedSize(s); setErr(''); }}
                  className={`min-w-12 rounded-md border px-3 py-2 text-sm font-bold transition ${selectedSize === s ? 'border-brand-pink bg-brand-pinkSoft text-brand-pink' : 'border-ink-300 text-ink-700 hover:border-ink-500'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            {err && <p className="mt-2 text-sm font-medium text-error">{err}</p>}
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button onClick={handleAddToBag} className="btn-primary flex-1">
              {added ? (<><Check className="h-5 w-5" /> Added</>) : (<><ShoppingBag className="h-5 w-5" /> Add to Bag</>)}
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`btn-outline flex-1 ${wished ? 'border-brand-pink text-brand-pink' : ''}`}
            >
              <Heart className={`h-5 w-5 ${wished ? 'fill-brand-pink' : ''}`} />
              {wished ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-lg border border-ink-200 bg-ink-100/50 p-4">
            {[
              { icon: <Truck className="h-5 w-5" />, label: 'Free Delivery' },
              { icon: <RotateCcw className="h-5 w-5" />, label: '15-Day Returns' },
              { icon: <ShieldCheck className="h-5 w-5" />, label: '100% Original' },
            ].map((t) => (
              <div key={t.label} className="flex flex-col items-center gap-1.5 text-center">
                <span className="text-brand-pink">{t.icon}</span>
                <span className="text-xs font-semibold text-ink-700">{t.label}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink-900">Product Description</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">{product.description}</p>
          </div>

          {/* Specs */}
          <div className="mt-6">
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink-900">Product Specifications</h3>
            <dl className="mt-2 divide-y divide-ink-100 rounded-lg border border-ink-200">
              {product.specifications.map((s) => (
                <div key={s.label} className="flex gap-4 px-4 py-2.5 text-sm">
                  <dt className="w-40 shrink-0 text-ink-500">{s.label}</dt>
                  <dd className="font-medium text-ink-900">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Recently viewed */}
      {recent.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-4 pt-8">
          <SectionHeader title="Recently Viewed" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {recent.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* You might also like */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10 pb-4">
        <SectionHeader title="You Might Also Like" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {related.slice(0, 10).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
