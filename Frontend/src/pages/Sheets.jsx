import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import { SheetAPI, SheetProblemsAPI, ProgressAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { SkeletonCard } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

export default function Sheets() {
  const { user } = useAuth();
  const [sheets, setSheets] = useState([]);
  const [meta, setMeta] = useState({}); // sheetId -> { count, solved }
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await SheetAPI.getAll();
        if (!mounted) return;
        setSheets(data || []);

        const metaEntries = await Promise.all(
          (data || []).map(async (s) => {
            try {
              const countRes = await SheetProblemsAPI.getProblemCount(s.id);
              let solved = 0;
              if (user?.id) {
                try {
                  const progRes = await ProgressAPI.getSheetProgress(user.id, s.id);
                  solved = (progRes.data || []).filter((p) => p.status === 'SOLVED').length;
                } catch { /* ignore */ }
              }
              const count = countRes.data?.count ?? countRes.data ?? 0;
              return [s.id, { count, solved }];
            } catch {
              return [s.id, { count: 0, solved: 0 }];
            }
          })
        );
        if (mounted) setMeta(Object.fromEntries(metaEntries));
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [user?.id]);

  const filtered = sheets.filter((s) => s.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">DSA Sheets</h1>
        <p className="text-secondary text-sm">Structured, topic-wise problem sets curated for interview prep.</p>
      </div>

      <div className="relative mb-8 max-w-md">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sheets…"
          className="w-full rounded-xl border bg-transparent pl-10 pr-4 py-2.5 text-sm outline-none focus:border-emerald focus-ring"
          style={{ borderColor: 'var(--border)' }}
        />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No sheets found"
          description={sheets.length === 0 ? 'No sheets have been created yet — an admin can add one from the Admin Panel.' : 'Try a different search term.'}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s, idx) => {
            const m = meta[s.id] || { count: 0, solved: 0 };
            const pct = m.count ? Math.round((m.solved / m.count) * 100) : 0;
            return (
              <div key={s.id} className="surface border rounded-2xl p-5 flex flex-col hover:border-emerald/40 transition">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold leading-snug">{s.title}</h3>
                  {idx === 0 && (
                    <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet/15 text-violet">Most Popular</span>
                  )}
                </div>
                <p className="text-sm text-secondary mb-4 line-clamp-2 flex-1">{s.description || 'No description provided.'}</p>
                <p className="text-xs text-secondary mb-2">{m.count} Problems</p>
                <div className="h-2 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden mb-1.5">
                  <div className="h-full rounded-full bg-emerald" style={{ width: `${pct}%` }} />
                </div>
                <p className="text-xs text-secondary mb-4">{pct}% Completed</p>
                <Link
                  to={`/sheets/${s.id}`}
                  className="inline-flex items-center justify-center gap-2 border rounded-xl py-2.5 text-sm font-semibold hover:bg-emerald hover:text-white hover:border-emerald transition"
                  style={{ borderColor: 'var(--border)' }}
                >
                  View Sheet <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
