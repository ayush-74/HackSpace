export function Field({ label, children, hint }) {
  return (
    <label className="block mb-4">
      <span className="block text-sm font-medium mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-xs text-secondary mt-1">{hint}</span>}
    </label>
  );
}

export function inputClass(extra = '') {
  return `w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald focus-ring ${extra}`;
}
