import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, Heart, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { getProduct } from '@/data/products';

export default function BagPage() {
  const { bag, updateQty, removeFromBag, toggleWishlist, bagCount } = useStore();
  const navigate = useNavigate();

  const items = bag
    .map((b) => ({ bag: b, product: getProduct(b.productId) }))
    .filter((x): x is { bag: typeof x.bag; product: NonNullable<typeof x.product> } => !!x.product);

  const mrpTotal = items.reduce((s, x) => s + x.product.mrp * x.bag.quantity, 0);
  const total = items.reduce((s, x) => s + x.product.price * x.bag.quantity, 0);
  const discount = mrpTotal - total;
  const shipping = total >= 999 || total === 0 ? 0 : 99;
  const couponDiscount = total > 1500 ? 150 : 0;
  const payable = total - couponDiscount + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto grid max-w-md place-items-center px-4 py-24 text-center">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-brand-pinkSoft">
          <ShoppingBag className="h-10 w-10 text-brand-pink" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold">Your bag is empty</h1>
        <p className="mt-2 text-sm text-ink-500">Looks like you haven&apos;t added anything yet. Let&apos;s fix that!</p>
        <Link to="/" className="btn-primary mt-6">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      <h1 className="mb-5 font-display text-2xl font-bold">Shopping Bag <span className="text-base font-medium text-ink-500">({bagCount} items)</span></h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        {/* items */}
        <div className="space-y-3">
          {items.map(({ bag: b, product: p }) => (
            <div key={`${p.id}-${b.size}`} className="flex gap-4 rounded-lg border border-ink-200 bg-white p-4">
              <Link to={`/product/${p.id}`} className="shrink-0">
                <img src={p.image} alt={p.title} className="h-32 w-24 rounded-md object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold text-ink-900">{p.brand}</p>
                    <p className="truncate text-sm text-ink-500">{p.title}</p>
                  </div>
                  <button onClick={() => removeFromBag(p.id, b.size)} className="text-ink-300 transition-colors hover:text-error" aria-label="Remove">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <span className="text-xs text-ink-500">Size: <span className="font-bold text-ink-700">{b.size}</span></span>
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    className="text-xs font-semibold text-brand-pink hover:underline"
                  >
                    Move to Wishlist
                  </button>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-base font-bold text-ink-900">Rs. {p.price.toLocaleString('en-IN')}</span>
                  <span className="price-strike">{p.mrp.toLocaleString('en-IN')}</span>
                  <span className="price-discount">({p.discount}% OFF)</span>
                </div>
                {/* qty */}
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center rounded-md border border-ink-300">
                    <button onClick={() => updateQty(p.id, b.size, b.quantity - 1)} className="grid h-8 w-8 place-items-center text-ink-700 hover:bg-ink-100" aria-label="Decrease">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold">{b.quantity}</span>
                    <button onClick={() => updateQty(p.id, b.size, b.quantity + 1)} className="grid h-8 w-8 place-items-center text-ink-700 hover:bg-ink-100" aria-label="Increase">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-xs text-ink-500">In stock</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* summary */}
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <div className="rounded-lg border border-ink-200 bg-white p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink-900">Order Summary</h2>
            {/* coupon */}
            <div className="mt-3 flex items-center gap-2 rounded-md border border-dashed border-brand-pink bg-brand-pinkSoft p-3">
              <Tag className="h-4 w-4 text-brand-pink" />
              <span className="text-xs font-semibold text-brand-pink">MYNTRA150 applied — Rs. 150 off on orders above ₹1500</span>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <Row label={`Bag MRP (${items.length} items)`} value={`Rs. ${mrpTotal.toLocaleString('en-IN')}`} />
              <Row label="Product Discount" value={`- Rs. ${discount.toLocaleString('en-IN')}`} green />
              {couponDiscount > 0 && <Row label="Coupon Discount" value={`- Rs. ${couponDiscount}`} green />}
              <Row label="Shipping Fee" value={shipping === 0 ? 'FREE' : `Rs. ${shipping}`} green={shipping === 0} />
              <div className="border-t border-ink-200 pt-3">
                <Row label="Total Payable" value={`Rs. ${payable.toLocaleString('en-IN')}`} bold />
              </div>
            </dl>
            <p className="mt-3 text-xs text-success font-medium">You save Rs. {(discount + couponDiscount).toLocaleString('en-IN')} on this order!</p>
            <button onClick={() => navigate('/checkout')} className="btn-primary mt-4 w-full">
              Place Order <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, bold, green }: { label: string; value: string; bold?: boolean; green?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className={bold ? 'font-bold text-ink-900' : 'text-ink-500'}>{label}</dt>
      <dd className={`${bold ? 'text-base font-bold text-ink-900' : 'text-ink-700'} ${green ? 'text-success' : ''}`}>{value}</dd>
    </div>
  );
}
