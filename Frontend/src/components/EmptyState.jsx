import { Inbox } from 'lucide-react';

export default function EmptyState({ icon: Icon = Inbox, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-2xl border border-dashed" style={{ borderColor: 'var(--border)' }}>
      <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 bg-emerald/10">
        <Icon size={26} className="text-emerald" />
      </div>
      <h3 className="font-semibold text-lg mb-1">{title}</h3>
      {description && <p className="text-secondary text-sm max-w-sm mb-5">{description}</p>}
      {action}
    </div>
  );
}
