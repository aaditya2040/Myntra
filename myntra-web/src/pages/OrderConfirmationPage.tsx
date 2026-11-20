import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

export default function OrderConfirmationPage() {
  const { id } = useParams();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="grid place-items-center py-24 text-center">
        <p className="text-lg font-bold">Order not found</p>
        <Link to="/" className="btn-primary mt-4">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 text-center animate-fade-in">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-success/10">
        <CheckCircle2 className="h-12 w-12 text-success" />
      </div>
      <h1 className="mt-5 font-display text-3xl font-bold text-ink-900">Order Confirmed!</h1>
      <p className="mt-2 text-ink-500">Thank you for shopping with us. Your order has been placed successfully.</p>

      <div className="mt-6 rounded-lg border border-ink-200 bg-white p-5 text-left">
        <div className="flex items-center justify-between border-b border-ink-100 pb-3">
          <div>
            <p className="text-xs text-ink-500">Order ID</p>
            <p className="font-bold text-ink-900">{order.id}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-ink-500">Total Paid</p>
            <p className="font-bold text-ink-900">Rs. {order.total.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="mt-3 text-sm">
          <p className="text-ink-500">Shipping to: <span className="font-medium text-ink-900">{order.address.name}, {order.address.city}, {order.address.state} - {order.address.pincode}</span></p>
          <p className="text-ink-500">Payment: <span className="font-medium text-ink-900">{order.paymentMethod}</span></p>
          <p className="text-ink-500">Estimated delivery: <span className="font-medium text-success">{order.timeline[4].date}</span></p>
        </div>

        <div className="mt-4 space-y-2">
          {order.items.map((it) => (
            <div key={`${it.productId}-${it.size}`} className="flex items-center gap-3 rounded-md bg-ink-100/60 p-2">
              <img src={it.image} alt={it.title} className="h-16 w-12 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-ink-900">{it.brand}</p>
                <p className="truncate text-xs text-ink-500">{it.title}</p>
                <p className="text-xs text-ink-500">Size: {it.size} · Qty: {it.quantity}</p>
              </div>
              <span className="text-sm font-bold">Rs. {(it.price * it.quantity).toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to={`/account/orders`} className="btn-outline">
          <Package className="h-4 w-4" /> Track Order
        </Link>
        <Link to="/" className="btn-primary">
          Continue Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
