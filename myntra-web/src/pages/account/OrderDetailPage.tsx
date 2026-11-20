import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Truck, MapPin } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

export default function OrderDetailPage() {
  const { id } = useParams();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="grid place-items-center py-16 text-center">
        <p className="text-lg font-bold">Order not found</p>
        <Link to="/account/orders" className="btn-primary mt-4">Back to Orders</Link>
      </div>
    );
  }

  const currentStep = order.timeline.findIndex((t) => !t.done);

  return (
    <div className="space-y-4 animate-fade-in">
      <Link to="/account/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-ink-500 hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" /> Back to Orders
      </Link>

      <div className="rounded-lg border border-ink-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-4">
          <div>
            <p className="text-sm text-ink-500">Order ID</p>
            <p className="font-bold text-ink-900">#{order.id}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-ink-500">Placed on</p>
            <p className="font-medium text-ink-900">{new Date(order.placedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
          </div>
          <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">{order.status}</span>
        </div>

        {/* Tracking timeline */}
        <div className="mt-6">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
            <Truck className="h-4 w-4 text-brand-pink" /> Shipment Tracking
          </h3>
          <div className="relative">
            {order.timeline.map((t, i) => {
              const done = t.done || i < currentStep;
              const active = i === currentStep;
              return (
                <div key={t.status} className="flex gap-4 pb-6 last:pb-0">
                  <div className="flex flex-col items-center">
                    <span className={`grid h-8 w-8 place-items-center rounded-full border-2 transition ${done ? 'border-success bg-success text-white' : active ? 'border-brand-pink bg-brand-pinkSoft text-brand-pink' : 'border-ink-200 bg-white text-ink-300'}`}>
                      {done ? <Check className="h-4 w-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
                    </span>
                    {i < order.timeline.length - 1 && <span className={`mt-1 h-full w-0.5 ${done ? 'bg-success' : 'bg-ink-200'}`} />}
                  </div>
                  <div className="pt-1">
                    <p className={`text-sm font-bold ${done || active ? 'text-ink-900' : 'text-ink-300'}`}>{t.status}</p>
                    <p className="text-xs text-ink-500">{active ? 'In progress' : `Expected: ${t.date}`}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="rounded-lg border border-ink-200 bg-white p-5">
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wide">Items in Order</h3>
        <div className="space-y-3">
          {order.items.map((it) => (
            <div key={it.productId + it.size} className="flex gap-3 rounded-md bg-ink-100/50 p-3">
              <img src={it.image} alt={it.title} className="h-20 w-16 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-ink-900">{it.brand}</p>
                <p className="truncate text-xs text-ink-500">{it.title}</p>
                <p className="mt-1 text-xs text-ink-500">Size: {it.size} · Qty: {it.quantity}</p>
                <p className="mt-1 text-sm font-bold">Rs. {(it.price * it.quantity).toLocaleString('en-IN')}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between border-t border-ink-100 pt-3 text-sm">
          <span className="text-ink-500">Total Paid ({order.paymentMethod})</span>
          <span className="font-bold text-ink-900">Rs. {order.total.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Address */}
      <div className="rounded-lg border border-ink-200 bg-white p-5">
        <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
          <MapPin className="h-4 w-4 text-brand-pink" /> Delivery Address
        </h3>
        <p className="text-sm font-bold text-ink-900">{order.address.name}</p>
        <p className="text-sm text-ink-500">{order.address.line1}, {order.address.city}, {order.address.state} - {order.address.pincode}</p>
        <p className="text-sm text-ink-500">Phone: {order.address.phone}</p>
      </div>
    </div>
  );
}
