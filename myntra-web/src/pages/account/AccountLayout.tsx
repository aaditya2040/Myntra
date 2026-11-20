import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { User, Package, MapPin, Settings, Heart, LogOut } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

const NAV = [
  { to: '/account', label: 'My Profile', icon: User, end: true },
  { to: '/account/orders', label: 'My Orders', icon: Package },
  { to: '/account/addresses', label: 'Saved Addresses', icon: MapPin },
  { to: '/account/settings', label: 'Settings', icon: Settings },
];

export default function AccountLayout() {
  const { user, logout, wishlist } = useStore();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="grid place-items-center py-24 text-center">
        <p className="text-lg font-bold">Please sign in to view your account</p>
        <button onClick={() => navigate('/login')} className="btn-primary mt-4">Sign In</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      <h1 className="mb-5 font-display text-2xl font-bold">My Account</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        {/* sidebar */}
        <aside>
          <div className="rounded-lg border border-ink-200 bg-white p-4">
            <div className="mb-4 flex items-center gap-3 border-b border-ink-100 pb-4">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-brand-pinkSoft text-lg font-bold text-brand-pink">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink-900">{user.name}</p>
                <p className="truncate text-xs text-ink-500">{user.email}</p>
              </div>
            </div>
            <nav className="space-y-1">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-brand-pinkSoft text-brand-pink' : 'text-ink-700 hover:bg-ink-100'}`
                  }
                >
                  <n.icon className="h-4 w-4" /> {n.label}
                </NavLink>
              ))}
              <NavLink to="/wishlist" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100">
                <Heart className="h-4 w-4" /> Wishlist <span className="ml-auto text-xs text-ink-300">({wishlist.length})</span>
              </NavLink>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-error hover:bg-error/5"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </nav>
          </div>
        </aside>

        {/* content */}
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
