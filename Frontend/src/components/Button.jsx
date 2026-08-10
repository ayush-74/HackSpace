import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-emerald text-white hover:bg-emerald-light shadow-sm hover:shadow-glow',
  outline: 'border hover:bg-emerald/10',
  ghost: 'hover:bg-emerald/10',
  danger: 'bg-difficulty-hard/10 text-difficulty-hard border border-difficulty-hard/30 hover:bg-difficulty-hard/20',
};

export default function Button({
  children,
  variant = 'primary',
  loading = false,
  className = '',
  disabled,
  size = 'md',
  ...props
}) {
  const pad = size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2.5 text-sm';
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus-ring disabled:opacity-60 disabled:cursor-not-allowed ${pad} ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
}
