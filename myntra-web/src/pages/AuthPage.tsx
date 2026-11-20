import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Phone, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/StoreContext';

export default function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { login } = useStore();
  const navigate = useNavigate();
  const isSignup = mode === 'signup';

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (isSignup && form.name.trim().length < 2) e.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (isSignup && form.phone && !/^\d{10}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit phone number';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (isSignup && form.confirm !== form.password) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    login(form.email, isSignup ? form.name : undefined);
    navigate('/account');
  };

  return (
    <div className="grid min-h-[calc(100vh-180px)] place-items-center px-4 py-10">
      <div className="w-full max-w-md animate-slide-up">
        <div className="rounded-2xl border border-ink-200 bg-white p-8 shadow-card">
          <div className="mb-6 text-center">
            <Link to="/" className="font-display text-3xl font-extrabold text-brand-pink">Myntra</Link>
            <h1 className="mt-3 font-display text-2xl font-bold text-ink-900">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="mt-1 text-sm text-ink-500">
              {isSignup ? 'Join the fashion revolution' : 'Sign in to continue shopping'}
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4" noValidate>
            {isSignup && (
              <Field label="Full Name" icon={<User className="h-5 w-5" />} error={errors.name}>
                <input className="input-field pl-11" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </Field>
            )}
            <Field label="Email" icon={<Mail className="h-5 w-5" />} error={errors.email}>
              <input type="email" className="input-field pl-11" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </Field>
            {isSignup && (
              <Field label="Phone (optional)" icon={<Phone className="h-5 w-5" />} error={errors.phone}>
                <input className="input-field pl-11" placeholder="10-digit mobile number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </Field>
            )}
            <Field label="Password" icon={<Lock className="h-5 w-5" />} error={errors.password}>
              <input type={showPw ? 'text' : 'password'} className="input-field pl-11 pr-11" placeholder="Min 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-500">
                {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </Field>
            {isSignup && (
              <Field label="Confirm Password" icon={<Lock className="h-5 w-5" />} error={errors.confirm}>
                <input type={showPw ? 'text' : 'password'} className="input-field pl-11" placeholder="Re-enter password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
              </Field>
            )}

            <button type="submit" className="btn-primary w-full">
              {isSignup ? 'Create Account' : 'Sign In'} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-ink-500">
            {isSignup ? 'Already have an account? ' : 'New to Myntra? '}
            <Link to={isSignup ? '/login' : '/signup'} className="font-bold text-brand-pink hover:underline">
              {isSignup ? 'Sign In' : 'Create Account'}
            </Link>
          </p>
          <p className="mt-3 text-center text-xs text-ink-300">Demo authentication — no real account is created.</p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, icon, error, children }: { label: string; icon: React.ReactNode; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300">{icon}</span>
        {children}
      </div>
      {error && <p className="mt-1 text-xs font-medium text-error">{error}</p>}
    </div>
  );
}
