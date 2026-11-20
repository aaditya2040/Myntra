import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const COLS = [
  {
    title: 'Online Shopping',
    links: ['Men', 'Women', 'Kids', 'Home & Living', 'Beauty', 'Gift Cards'],
  },
  {
    title: 'Customer Policies',
    links: ['Contact Us', 'FAQ', 'Terms of Use', 'Track Orders', 'Shipping', 'Returns'],
  },
  {
    title: 'Popular Links',
    links: ['Bestsellers', 'New Arrivals', 'Deals of the Day', 'Trending Brands', 'Sale'],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-200 bg-ink-100/60">
      <div className="mx-auto max-w-[1400px] px-4 py-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-900">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link to="/" className="text-sm text-ink-500 transition-colors hover:text-brand-pink">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-900">Keep In Touch</h4>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 bg-white text-ink-500 transition-colors hover:border-brand-pink hover:text-brand-pink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-6 rounded-lg bg-white p-4 shadow-sm">
              <p className="text-sm font-bold text-ink-900">100% Original</p>
              <p className="mt-1 text-xs text-ink-500">Guaranteed authentic products, every time.</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-ink-200 pt-8 md:grid-cols-3">
          {[
            { t: 'Easy Returns & Replacement', d: '15-day return policy on all orders' },
            { t: 'Secure Payments', d: '100% protected payments' },
            { t: 'Fast Delivery', d: 'Free shipping on orders above ₹999' },
          ].map((f) => (
            <div key={f.t} className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-pinkSoft text-brand-pink">
                <span className="text-lg font-bold">★</span>
              </div>
              <div>
                <p className="text-sm font-bold text-ink-900">{f.t}</p>
                <p className="text-xs text-ink-500">{f.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-ink-200 pt-6 text-center md:flex-row md:text-left">
          <p className="text-xs text-ink-500">
            © 2026 Myntra.clone — A demo fashion e-commerce experience built for showcase purposes.
          </p>
          <p className="text-xs text-ink-500">
            Made with <span className="text-brand-pink">♥</span> inspired by Myntra
          </p>
        </div>
      </div>
    </footer>
  );
}
