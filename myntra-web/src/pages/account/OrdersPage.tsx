import { Link } from 'react-router-dom';
import { Package, ChevronRight } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

export default function OrdersPage() {
  const { orders } = useStore();

  if (orders.length === 0) {
    return (
      <div className="grid place-items-center rounded-lg border border-dashed border-ink-200 py-16 text-center">
        <Package className="h-12 w-12 text-ink-300" />
        <p className="mt-4 text-lg font-bold">No orders yet</p>
        <p className="mt-1 text-sm text-ink-500">When you place orders, they&apos;ll appear here.</p>
        <Link to="/" className="btn-primary mt-4">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
    <h2 className="text-lg font-bold">My Orders</h2>
      {orders.map((o) => (
        <Link
          key={o.id}
          to={`/account/orders/${o.id}`}
          className="block rounded-lg border border-ink-200 bg-white p-4 transition hover:shadow-card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-ink-900">Order #{o.id}</p>
              <p className="text-xs text-ink-500">Placed on {new Date(o.placedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
            </div>
            <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">{o.status}</span>
          </div>

          <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {o.items.slice(0, 4).map((it) => (
              <img key={it.productId + it.size} src={it.image} alt={it.title} className="h-16 w-12 shrink-0 rounded object-cover" />
            ))}
            {o.items.length > 4 && (
              <span className="shrink-0 text-sm font-medium text-ink-500">+{o.items.length - 4} more</span>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3">
            <span className="text-sm text-ink-500">{o.items.length} item(s) · Rs. {o.total.toLocaleString('en-IN')}</span>
            <span className="flex items-center gap-1 text-sm font-semibold text-brand-pink">Track <ChevronRight className="h-4 w-4" /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}
