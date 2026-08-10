import { useState } from 'react';
import { useLocation, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Code2, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Field, inputClass } from '../components/Field';
import Button from '../components/Button';

export default function Auth() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', remember: true, agree: false });
  const [error, setError] = useState('');

  const { login, register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (form.password !== form.confirm) {
        setError('Passwords do not match.');
        return;
      }
      if (!form.agree) {
        setError('Please agree to the Terms of Service to continue.');
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        toast.success('Welcome back!');
      } else {
        await register(form.name, form.email, form.password);
        toast.success('Account created — welcome to HackSpace!');
      }
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      setError(
        err.isProfileFetchError
          ? 'Signed in, but could not load your profile from the server. This usually means the backend is unreachable or misconfigured (check CORS) — see the browser console for details.'
          : err.response?.data?.message ||
            (typeof err.response?.data === 'string' ? err.response.data : null) ||
            (mode === 'login' ? 'Invalid email or password.' : 'Registration failed. Try a different email.')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-emerald/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-electric/20 blur-3xl rounded-full pointer-events-none" />

      <div className="relative w-full max-w-md surface border rounded-3xl shadow-2xl backdrop-blur p-8">
        <div className="flex flex-col items-center mb-6">
          <span className="w-12 h-12 rounded-xl bg-emerald/15 flex items-center justify-center mb-3">
            <Code2 size={24} className="text-emerald" />
          </span>
          <h1 className="text-xl font-bold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
          <p className="text-sm text-secondary mt-1">
            {mode === 'login' ? 'Sign in to continue your DSA prep' : 'Start tracking your DSA journey today'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6 p-1 rounded-xl border" style={{ borderColor: 'var(--border)' }}>
          <button
            className={`py-2 rounded-lg text-sm font-semibold transition ${mode === 'login' ? 'bg-emerald text-white' : 'text-secondary hover:text-current'}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            Sign In
          </button>
          <button
            className={`py-2 rounded-lg text-sm font-semibold transition ${mode === 'register' ? 'bg-emerald text-white' : 'text-secondary hover:text-current'}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="mb-4 text-sm text-difficulty-hard bg-difficulty-hard/10 border border-difficulty-hard/30 rounded-xl px-3.5 py-2.5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <Field label="Full Name">
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
                <input required value={form.name} onChange={update('name')} className={inputClass('pl-10')} placeholder="Nikhil Sharma" style={{ borderColor: 'var(--border)' }} />
              </div>
            </Field>
          )}

          <Field label="Email">
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
              <input required type="email" value={form.email} onChange={update('email')} className={inputClass('pl-10')} placeholder="you@example.com" style={{ borderColor: 'var(--border)' }} />
            </div>
          </Field>

          <Field label="Password">
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
              <input
                required
                minLength={6}
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={update('password')}
                className={inputClass('pl-10 pr-10')}
                placeholder="••••••••"
                style={{ borderColor: 'var(--border)' }}
              />
              <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-secondary hover:text-current">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </Field>

          {mode === 'register' && (
            <Field label="Confirm Password">
              <input
                required
                type={showPassword ? 'text' : 'password'}
                value={form.confirm}
                onChange={update('confirm')}
                className={inputClass()}
                placeholder="••••••••"
                style={{ borderColor: 'var(--border)' }}
              />
            </Field>
          )}

          {mode === 'login' ? (
            <div className="flex items-center justify-between mb-6 -mt-1">
              <label className="flex items-center gap-2 text-sm text-secondary">
                <input type="checkbox" checked={form.remember} onChange={update('remember')} className="rounded accent-emerald" />
                Remember Me
              </label>
              <button type="button" className="text-sm text-emerald font-medium hover:underline">
                Forgot Password?
              </button>
            </div>
          ) : (
            <label className="flex items-start gap-2 text-sm text-secondary mb-6 -mt-1">
              <input type="checkbox" checked={form.agree} onChange={update('agree')} className="rounded accent-emerald mt-0.5" />
              I agree to the <span className="text-emerald font-medium">Terms of Service</span> &amp; Privacy Policy
            </label>
          )}

          <Button type="submit" loading={loading} className="w-full" size="md">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        {/* <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t" style={{ borderColor: 'var(--border)' }} />
          <span className="text-xs text-secondary">OR CONTINUE WITH</span>
          <div className="flex-1 border-t" style={{ borderColor: 'var(--border)' }} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => toast.info('Social login is not wired up on the backend yet.')} className="flex items-center justify-center gap-2 border rounded-xl py-2.5 text-sm font-medium hover:bg-emerald/10 transition" style={{ borderColor: 'var(--border)' }}>
            <GithubIcon size={16} /> GitHub
          </button>
          <button type="button" onClick={() => toast.info('Social login is not wired up on the backend yet.')} className="flex items-center justify-center gap-2 border rounded-xl py-2.5 text-sm font-medium hover:bg-emerald/10 transition" style={{ borderColor: 'var(--border)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Google
          </button>
        </div> */}

        <p className="text-center text-sm text-secondary mt-6">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button className="text-emerald font-semibold hover:underline" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Register' : 'Sign In'}
          </button>
        </p>
      </div>

      <Link to="/" className="absolute top-6 left-6 text-sm text-secondary hover:text-current flex items-center gap-2">
        <Code2 size={16} className="text-emerald" /> HackSpace
      </Link>
    </div>
  );
}
