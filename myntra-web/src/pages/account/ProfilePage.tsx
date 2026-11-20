import { useState } from 'react';
import { useStore } from '@/store/StoreContext';

export default function ProfilePage() {
  const { user, orders, wishlist, bagCount } = useStore();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');

  if (!user) return null;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-ink-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Profile Details</h2>
          <button onClick={() => setEditing((e) => !e)} className="text-sm font-semibold text-brand-pink hover:underline">
            {editing ? 'Cancel' : 'Edit'}
          </button>
        </div>

        <dl className="mt-4 divide-y divide-ink-100">
          <Row label="Full Name">
            {editing ? (
              <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
            ) : <span className="font-medium">{user.name}</span>}
          </Row>
          <Row label="Email">
            <span className="font-medium">{user.email}</span>
          </Row>
          <Row label="Mobile">
            {editing ? (
              <input className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Add phone number" />
            ) : <span className="font-medium">{phone || '—'}</span>}
          </Row>
          <Row label="Gender">
            <span className="font-medium capitalize">{user.gender ?? 'Not specified'}</span>
          </Row>
        </dl>

        {editing && (
          <button onClick={() => setEditing(false)} className="btn-primary mt-4">Save Changes</button>
        )}
      </div>

      {/* quick stats */}
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Orders" value={orders.length} />
        <Stat label="Wishlist" value={wishlist.length} />
        <Stat label="Bag Items" value={bagCount} />
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-8">
      <dt className="w-40 shrink-0 text-sm text-ink-500">{label}</dt>
      <dd className="text-sm text-ink-900">{children}</dd>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-ink-200 bg-white p-4 text-center">
      <p className="font-display text-2xl font-bold text-brand-pink">{value}</p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-500">{label}</p>
    </div>
  );
}
