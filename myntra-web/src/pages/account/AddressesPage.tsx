import { useState } from 'react';
import { Plus, Trash2, MapPin, Check, Pencil } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import type { Address } from '@/types';

const EMPTY = { name: '', phone: '', pincode: '', line1: '', line2: '', city: '', state: '', type: 'Home' as Address['type'] };

export default function AddressesPage() {
  const { addresses, addAddress, updateAddress, removeAddress } = useStore();
  const [show, setShow] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<typeof EMPTY>(EMPTY);

  const reset = () => { setForm(EMPTY); setShow(false); setEditingId(null); };

  const save = () => {
    if (!form.name || !form.phone || !form.pincode || !form.line1 || !form.city || !form.state) return;
    if (editingId) updateAddress(editingId, form);
    else addAddress({ ...form, isDefault: addresses.length === 0 });
    reset();
  };

  const edit = (a: Address) => { setForm({ name: a.name, phone: a.phone, pincode: a.pincode, line1: a.line1, line2: a.line2 ?? '', city: a.city, state: a.state, type: a.type }); setEditingId(a.id); setShow(true); };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Saved Addresses</h2>
        {!show && (
          <button onClick={() => { setForm(EMPTY); setEditingId(null); setShow(true); }} className="flex items-center gap-1 text-sm font-semibold text-brand-pink hover:underline">
            <Plus className="h-4 w-4" /> Add Address
          </button>
        )}
      </div>

      {show && (
        <div className="rounded-lg border border-ink-200 bg-white p-5">
          <h3 className="mb-3 text-sm font-bold">{editingId ? 'Edit Address' : 'Add New Address'}</h3>
          <div className="grid grid-cols-2 gap-3">
            <input className="input-field col-span-2 sm:col-span-1" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className="input-field col-span-2 sm:col-span-1" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input className="input-field col-span-2" placeholder="Address Line 1" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} />
            <input className="input-field col-span-2" placeholder="Address Line 2 (optional)" value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} />
            <input className="input-field" placeholder="Pincode" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
            <input className="input-field" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <input className="input-field col-span-2" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
          </div>
          <div className="mt-3 flex gap-2">
            {(['Home', 'Work', 'Other'] as const).map((t) => (
              <button key={t} onClick={() => setForm({ ...form, type: t })} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${form.type === t ? 'bg-brand-pink text-white' : 'border border-ink-200 text-ink-700'}`}>{t}</button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={save} className="btn-primary">{editingId ? 'Update' : 'Save'} Address</button>
            <button onClick={reset} className="btn-ghost">Cancel</button>
          </div>
        </div>
      )}

      {addresses.length === 0 && !show ? (
        <div className="grid place-items-center rounded-lg border border-dashed border-ink-200 py-16 text-center">
          <MapPin className="h-12 w-12 text-ink-300" />
          <p className="mt-4 font-bold">No saved addresses</p>
          <p className="mt-1 text-sm text-ink-500">Add an address to speed up checkout.</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {addresses.map((a) => (
            <div key={a.id} className={`rounded-lg border p-4 ${a.isDefault ? 'border-brand-pink bg-brand-pinkSoft/40' : 'border-ink-200 bg-white'}`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-bold text-ink-900">{a.name} <span className="ml-1 rounded bg-ink-100 px-1.5 py-0.5 text-[10px] font-semibold text-ink-500">{a.type}</span>{a.isDefault && <span className="ml-1 rounded bg-brand-pink px-1.5 py-0.5 text-[10px] font-semibold text-white">Default</span>}</p>
                  <p className="mt-1 text-sm text-ink-500">{a.line1}{a.line2 ? `, ${a.line2}` : ''}, {a.city}, {a.state} - {a.pincode}</p>
                  <p className="text-sm text-ink-500">Phone: {a.phone}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-3 border-t border-ink-100 pt-3">
                <button onClick={() => edit(a)} className="flex items-center gap-1 text-xs font-semibold text-ink-700 hover:text-brand-pink"><Pencil className="h-3.5 w-3.5" /> Edit</button>
                {!a.isDefault && <button onClick={() => updateAddress(a.id, { isDefault: true })} className="flex items-center gap-1 text-xs font-semibold text-ink-700 hover:text-brand-pink"><Check className="h-3.5 w-3.5" /> Set Default</button>}
                <button onClick={() => removeAddress(a.id)} className="flex items-center gap-1 text-xs font-semibold text-error hover:underline"><Trash2 className="h-3.5 w-3.5" /> Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
