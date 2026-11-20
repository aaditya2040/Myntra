import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, MapPin, CreditCard, Wallet, Banknote, Plus } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { getProduct } from '@/data/products';
import type { Address, Order, OrderItem } from '@/types';

export default function CheckoutPage() {
  const { bag, addresses, addAddress, addOrder, clearBag, user } = useStore();
  const navigate = useNavigate();

  const items = bag
    .map((b) => ({ bag: b, product: getProduct(b.productId) }))
    .filter((x): x is { bag: typeof x.bag; product: NonNullable<typeof x.product> } => !!x.product);

  const mrpTotal = items.reduce((s, x) => s + x.product.mrp * x.bag.quantity, 0);
  const total = items.reduce((s, x) => s + x.product.price * x.bag.quantity, 0);
  const discount = mrpTotal - total;
  const shipping = total >= 999 ? 0 : 99;
  const couponDiscount = total > 1500 ? 150 : 0;
  const payable = total - couponDiscount + shipping;

  const [selectedAddr, setSelectedAddr] = useState(addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? '');
  const [payment, setPayment] = useState('cod');
  const [showForm, setShowForm] = useState(addresses.length === 0);
  const [form, setForm] = useState({ name: user?.name ?? '', phone: '', pincode: '', line1: '', line2: '', city: '', state: '', type: 'Home' as Address['type'] });

  const handleAddAddress = () => {
    if (!form.name || !form.phone || !form.pincode || !form.line1 || !form.city || !form.state) return;
    addAddress({ ...form, isDefault: addresses.length === 0 });
    setShowForm(false);
    setForm({ name: '', phone: '', pincode: '', line1: '', line2: '', city: '', state: '', type: 'Home' });
  };

  const placeOrder = () => {
    const addr = addresses.find((a) => a.id === selectedAddr);
    if (!addr) { setShowForm(true); return; }
    const orderItems: OrderItem[] = items.map((x) => ({
      productId: x.product.id, title: x.product.title, brand: x.product.brand,
      image: x.product.image, size: x.bag.size, quantity: x.bag.quantity,
      price: x.product.price, mrp: x.product.mrp,
    }));
    const now = new Date();
    const eta = (d: number) => new Date(now.getTime() + d * 864e5).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
    const order: Order = {
      id: 'OD' + Date.now().toString().slice(-10),
      items: orderItems, total: payable, mrpTotal, discount: discount + couponDiscount,
      shipping, status: 'Placed', placedAt: Date.now(), address: addr,
      paymentMethod: payment === 'cod' ? 'Cash on Delivery' : payment === 'card' ? 'Credit/Debit Card' : payment === 'upi' ? 'UPI' : 'Wallet',
      timeline: [
        { status: 'Order Placed', date: eta(0), done: true },
        { status: 'Packed', date: eta(1), done: false },
        { status: 'Shipped', date: eta(2), done: false },
        { status: 'Out for Delivery', date: eta(4), done: false },
        { status: 'Delivered', date: eta(6), done: false },
      ],
    };
    addOrder(order);
    clearBag();
    navigate(`/order-confirmation/${order.id}`);
  };

  if (items.length === 0) {
    return (
      <div className="grid place-items-center py-24 text-center">
        <p className="text-lg font-bold">Your bag is empty</p>
        <button onClick={() => navigate('/bag')} className="btn-primary mt-4">Go to Bag</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      <h1 className="mb-5 font-display text-2xl font-bold">Checkout</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {/* Address */}
          <section className="rounded-lg border border-ink-200 bg-white p-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide"><MapPin className="h-4 w-4 text-brand-pink" /> Delivery Address</h2>
            <div className="space-y-2">
              {addresses.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedAddr(a.id)}
                  className={`flex w-full items-start gap-3 rounded-md border p-3 text-left transition ${selectedAddr === a.id ? 'border-brand-pink bg-brand-pinkSoft' : 'border-ink-200 hover:border-ink-300'}`}
                >
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${selectedAddr === a.id ? 'border-brand-pink bg-brand-pink text-white' : 'border-ink-300'}`}>
                    {selectedAddr === a.id && <Check className="h-3 w-3" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-ink-900">{a.name} <span className="ml-1 rounded bg-ink-100 px-1.5 py-0.5 text-[10px] font-semibold text-ink-500">{a.type}</span></p>
                    <p className="text-sm text-ink-500">{a.line1}, {a.city}, {a.state} - {a.pincode}</p>
                    <p className="text-sm text-ink-500">Phone: {a.phone}</p>
                  </div>
                </button>
              ))}
              {!showForm ? (
                <button onClick={() => setShowForm(true)} className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-ink-300 py-3 text-sm font-semibold text-ink-700 hover:border-brand-pink hover:text-brand-pink">
                  <Plus className="h-4 w-4" /> Add New Address
                </button>
              ) : (
                <div className="rounded-md border border-ink-200 p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input-field col-span-2 sm:col-span-1" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input className="input-field col-span-2 sm:col-span-1" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    <input className="input-field col-span-2" placeholder="Address Line 1" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} />
                    <input className="input-field" placeholder="Pincode" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
                    <input className="input-field" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                    <input className="input-field col-span-2" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={handleAddAddress} className="btn-primary">Save Address</button>
                    <button onClick={() => setShowForm(false)} className="btn-ghost">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-lg border border-ink-200 bg-white p-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide"><CreditCard className="h-4 w-4 text-brand-pink" /> Payment Method</h2>
            <div className="space-y-2">
              {[
                { id: 'cod', label: 'Cash on Delivery', icon: <Banknote className="h-5 w-5" /> },
                { id: 'card', label: 'Credit / Debit Card', icon: <CreditCard className="h-5 w-5" /> },
                { id: 'upi', label: 'UPI', icon: <Wallet className="h-5 w-5" /> },
                { id: 'wallet', label: 'Wallet', icon: <Wallet className="h-5 w-5" /> },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPayment(p.id)}
                  className={`flex w-full items-center gap-3 rounded-md border p-3 transition ${payment === p.id ? 'border-brand-pink bg-brand-pinkSoft' : 'border-ink-200 hover:border-ink-300'}`}
                >
                  <span className={payment === p.id ? 'text-brand-pink' : 'text-ink-500'}>{p.icon}</span>
                  <span className="text-sm font-semibold text-ink-900">{p.label}</span>
                  {payment === p.id && <Check className="ml-auto h-4 w-4 text-brand-pink" />}
                </button>
              ))}
            </div>
            <p className="mt-3 rounded-md bg-ink-100 px-3 py-2 text-xs text-ink-500">This is a demo checkout — no real payment will be processed.</p>
          </section>
        </div>

        {/* summary */}
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <div className="rounded-lg border border-ink-200 bg-white p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide">Price Details</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500">Bag Total ({items.length})</dt><dd className="text-ink-700">Rs. {mrpTotal.toLocaleString('en-IN')}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Discount</dt><dd className="text-success">- Rs. {(discount + couponDiscount).toLocaleString('en-IN')}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Shipping</dt><dd className={shipping === 0 ? 'text-success' : 'text-ink-700'}>{shipping === 0 ? 'FREE' : `Rs. ${shipping}`}</dd></div>
              <div className="flex justify-between border-t border-ink-200 pt-3"><dt className="font-bold text-ink-900">Total Payable</dt><dd className="text-base font-bold text-ink-900">Rs. {payable.toLocaleString('en-IN')}</dd></div>
            </dl>
            <button onClick={placeOrder} className="btn-primary mt-4 w-full" disabled={!selectedAddr}>
              {selectedAddr ? 'Place Order' : 'Add Address to Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
