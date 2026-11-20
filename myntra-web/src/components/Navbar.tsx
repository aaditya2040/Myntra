import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, LogOut, Package, Settings } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

const NAV_TABS = [
  { label: 'MEN', gender: 'men' },
  { label: 'WOMEN', gender: 'women' },
  { label: 'KIDS', gender: 'kids' },
  { label: 'HOME & LIVING', gender: 'home' },
  { label: 'BEAUTY', gender: 'beauty' },
  { label: 'GEN Z', gender: 'genz' },
] as const;

export default function Navbar() {
  const { bagCount, wishlist, user, logout } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-nav">
      {/* top promo strip */}
      <div className="bg-ink-900 px-4 py-1.5 text-center text-[11px] font-medium text-white">
        Flat 50% OFF site-wide + Free Shipping on orders above ₹999 &nbsp;|&nbsp; Use code: <span className="font-bold text-brand-pink">MYNTRA50</span>
      </div>

      <nav className="mx-auto flex max-w-[1400px] items-center gap-4 px-4 py-3">
        {/* logo */}
        <Link to="/" className="shrink-0">
          <span className="font-display text-2xl font-extrabold tracking-tight text-brand-pink">Myntra</span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-ink-500 sm:inline">.clone</span>
        </Link>

        {/* desktop nav tabs */}
        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_TABS.map((t) => (
            <li key={t.gender}>
              <Link to={`/catalogue/${t.gender}`} className="nav-link py-2">
                {t.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* search */}
        <form onSubmit={submitSearch} className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-300" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products, brands and more"
            className="w-full rounded-md bg-ink-100 py-2.5 pl-11 pr-4 text-sm text-ink-900 placeholder:text-ink-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-pink/30"
          />
        </form>

        {/* actions */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div ref={profileRef} className="relative">
            <button
              onClick={() => (user ? setProfileOpen((o) => !o) : navigate('/login'))}
              className="flex flex-col items-center text-ink-700 transition-colors hover:text-ink-900"
              aria-label="Profile"
            >
              <User className="h-6 w-6" />
              <span className="hidden text-[11px] font-semibold sm:block">
                {user ? user.name.split(' ')[0] : 'Profile'}
              </span>
            </button>
            {user && profileOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-56 animate-slide-down overflow-hidden rounded-lg border border-ink-200 bg-white py-2 shadow-cardHover">
                <div className="border-b border-ink-100 px-4 pb-2">
                  <p className="text-sm font-bold text-ink-900">{user.name}</p>
                  <p className="truncate text-xs text-ink-500">{user.email}</p>
                </div>
                <MenuItem to="/account" icon={<User className="h-4 w-4" />} label="My Profile" onClick={() => setProfileOpen(false)} />
                <MenuItem to="/account/orders" icon={<Package className="h-4 w-4" />} label="Orders" onClick={() => setProfileOpen(false)} />
                <MenuItem to="/wishlist" icon={<Heart className="h-4 w-4" />} label="Wishlist" onClick={() => setProfileOpen(false)} />
                <MenuItem to="/account/settings" icon={<Settings className="h-4 w-4" />} label="Settings" onClick={() => setProfileOpen(false)} />
                <button
                  onClick={() => {
                    logout();
                    setProfileOpen(false);
                    navigate('/');
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-error hover:bg-ink-100"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </div>
            )}
          </div>

          <Link to="/wishlist" className="relative flex flex-col items-center text-ink-700 transition-colors hover:text-ink-900" aria-label="Wishlist">
            <Heart className="h-6 w-6" />
            <span className="hidden text-[11px] font-semibold sm:block">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="absolute -right-1.5 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-brand-pink px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link to="/bag" className="relative flex flex-col items-center text-ink-700 transition-colors hover:text-ink-900" aria-label="Bag">
            <ShoppingBag className="h-6 w-6" />
            <span className="hidden text-[11px] font-semibold sm:block">Bag</span>
            {bagCount > 0 && (
              <span className="absolute -right-1.5 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-brand-pink px-1 text-[10px] font-bold text-white">
                {bagCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* mobile nav tabs */}
      <ul className="no-scrollbar flex items-center gap-4 overflow-x-auto border-t border-ink-100 px-4 py-2 lg:hidden">
        {NAV_TABS.map((t) => (
          <li key={t.gender}>
            <Link to={`/catalogue/${t.gender}`} className="whitespace-nowrap text-xs font-bold uppercase tracking-wide text-ink-700">
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}

function MenuItem({ to, icon, label, onClick }: { to: string; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100">
      {icon} {label}
    </Link>
  );
}
