import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Lock, Shield, Trash2, Check, AlertCircle } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

export default function SettingsPage() {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    whatsapp: false,
    promotions: true,
  });

  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [pwSuccess, setPwSuccess] = useState(false);
  const [pwError, setPwError] = useState('');
  const [savedPreferences, setSavedPreferences] = useState(false);

  const handlePwChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');
    setPwSuccess(false);

    if (!pwForm.current || !pwForm.newPw) {
      setPwError('Please fill in all password fields.');
      return;
    }
    if (pwForm.newPw.length < 6) {
      setPwError('New password must be at least 6 characters.');
      return;
    }
    if (pwForm.newPw !== pwForm.confirm) {
      setPwError('New passwords do not match.');
      return;
    }

    setPwSuccess(true);
    setPwForm({ current: '', newPw: '', confirm: '' });
    setTimeout(() => setPwSuccess(false), 4000);
  };

  const handlePreferencesSave = () => {
    setSavedPreferences(true);
    setTimeout(() => setSavedPreferences(false), 3000);
  };

  const clearShoppingData = () => {
    if (window.confirm('Are you sure you want to clear your local shopping history and wishlist?')) {
      localStorage.removeItem('myntra_wishlist');
      localStorage.removeItem('myntra_bag');
      localStorage.removeItem('myntra_recent');
      window.location.reload();
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      logout();
      localStorage.removeItem('myntra_orders');
      localStorage.removeItem('myntra_addresses');
      navigate('/');
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-lg font-bold">Account Settings</h2>

      {/* Notifications */}
      <div className="rounded-lg border border-ink-200 bg-white p-6 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-ink-900">
          <Bell className="h-5 w-5 text-brand-pink" /> Notification Preferences
        </h3>
        <p className="mt-1 text-xs text-ink-500">
          Manage how we communicate with you regarding your orders and offers.
        </p>

        <div className="mt-4 space-y-3">
          <label className="flex items-center justify-between cursor-pointer py-1">
            <div>
              <p className="text-sm font-medium text-ink-900">Email Notifications</p>
              <p className="text-xs text-ink-500">Receive order receipts, shipping updates, and account alerts</p>
            </div>
            <input
              type="checkbox"
              checked={notifications.email}
              onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
              className="h-4 w-4 rounded accent-brand-pink"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer py-1 border-t border-ink-100 pt-3">
            <div>
              <p className="text-sm font-medium text-ink-900">SMS Order Updates</p>
              <p className="text-xs text-ink-500">Delivery tracking links and OTP verification via SMS</p>
            </div>
            <input
              type="checkbox"
              checked={notifications.sms}
              onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
              className="h-4 w-4 rounded accent-brand-pink"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer py-1 border-t border-ink-100 pt-3">
            <div>
              <p className="text-sm font-medium text-ink-900">WhatsApp Alerts</p>
              <p className="text-xs text-ink-500">Get order tracking and exclusive discounts on WhatsApp</p>
            </div>
            <input
              type="checkbox"
              checked={notifications.whatsapp}
              onChange={(e) => setNotifications({ ...notifications, whatsapp: e.target.checked })}
              className="h-4 w-4 rounded accent-brand-pink"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer py-1 border-t border-ink-100 pt-3">
            <div>
              <p className="text-sm font-medium text-ink-900">Promotions & Recommendations</p>
              <p className="text-xs text-ink-500">Curated sales, fashion edits, and price-drop alerts</p>
            </div>
            <input
              type="checkbox"
              checked={notifications.promotions}
              onChange={(e) => setNotifications({ ...notifications, promotions: e.target.checked })}
              className="h-4 w-4 rounded accent-brand-pink"
            />
          </label>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button onClick={handlePreferencesSave} className="btn-primary text-xs py-2 px-4">
            Save Preferences
          </button>
          {savedPreferences && (
            <span className="flex items-center gap-1 text-xs font-semibold text-success">
              <Check className="h-4 w-4" /> Preferences saved!
            </span>
          )}
        </div>
      </div>

      {/* Change Password */}
      <div className="rounded-lg border border-ink-200 bg-white p-6 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-ink-900">
          <Lock className="h-5 w-5 text-brand-pink" /> Change Password
        </h3>
        <p className="mt-1 text-xs text-ink-500">Update your password to keep your account secure.</p>

        <form onSubmit={handlePwChange} className="mt-4 max-w-md space-y-3">
          <div>
            <label className="block text-xs font-semibold text-ink-700">Current Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={pwForm.current}
              onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
              className="input-field mt-1"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-700">New Password</label>
            <input
              type="password"
              placeholder="At least 6 characters"
              value={pwForm.newPw}
              onChange={(e) => setPwForm({ ...pwForm, newPw: e.target.value })}
              className="input-field mt-1"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-700">Confirm New Password</label>
            <input
              type="password"
              placeholder="Repeat new password"
              value={pwForm.confirm}
              onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })}
              className="input-field mt-1"
            />
          </div>

          {pwError && (
            <p className="flex items-center gap-1 text-xs font-medium text-error">
              <AlertCircle className="h-3.5 w-3.5" /> {pwError}
            </p>
          )}

          {pwSuccess && (
            <p className="flex items-center gap-1 text-xs font-medium text-success">
              <Check className="h-3.5 w-3.5" /> Password updated successfully!
            </p>
          )}

          <button type="submit" className="btn-primary text-xs py-2 px-4 mt-2">
            Update Password
          </button>
        </form>
      </div>

      {/* Privacy and Data */}
      <div className="rounded-lg border border-ink-200 bg-white p-6 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-ink-900">
          <Shield className="h-5 w-5 text-brand-pink" /> Privacy & Local Data
        </h3>
        <p className="mt-1 text-xs text-ink-500">Manage locally cached preferences, recently viewed items, and session storage.</p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={clearShoppingData} className="btn-outline text-xs py-2 px-4">
            Clear Browsing History & Wishlist
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-lg border border-error/20 bg-error/5 p-6 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-error">
          <Trash2 className="h-5 w-5" /> Danger Zone
        </h3>
        <p className="mt-1 text-xs text-ink-500">
          Permanently delete your account, saved addresses, and all local order records.
        </p>

        <div className="mt-4">
          <button
            onClick={handleDeleteAccount}
            className="rounded-md bg-error px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-error/90"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
