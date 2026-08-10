import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ExternalLink, Search, Star, ListChecks } from 'lucide-react';
import { SheetAPI, ProgressAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import DifficultyBadge from '../components/DifficultyBadge';
import EmptyState from '../components/EmptyState';
import { SkeletonRow } from '../components/Skeleton';
import { useLocalSet } from '../utils/localState';

export default function SheetDetail() {
  const { sheetId } = useParams();
  const { user } = useAuth();
  const toast = useToast();

  const [sheet, setSheet] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('ALL');
  const [status, setStatus] = useState('ALL');

  const [bookmarks, toggleBookmark] = useLocalSet(`algotracker_bookmarks_${user?.id ?? 'guest'}`);
  const [revisit, toggleRevisit] = useLocalSet(`algotracker_revisit_${user?.id ?? 'guest'}`);

  const load = async () => {
    setLoading(true);
    try {
      const [sheetRes, progRes] = await Promise.all([
        SheetAPI.getById(sheetId),
        user?.id ? ProgressAPI.getSheetProgress(user.id, sheetId) : Promise.resolve({ data: [] }),
      ]);
      setSheet(sheetRes.data);
      setRows(progRes.data || []);
    } catch {
      toast.error('Could not load this sheet.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [sheetId, user?.id]);

  const solvedCount = rows.filter((r) => r.status === 'SOLVED').length;
  const pct = rows.length ? Math.round((solvedCount / rows.length) * 100) : 0;

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (difficulty !== 'ALL' && r.difficulty !== difficulty) return false;
      const effectiveStatus = revisit.has(r.problemId) ? 'REVISIT' : r.status;
      if (status !== 'ALL' && effectiveStatus !== status) return false;
      return true;
    });
  }, [rows, search, difficulty, status, revisit]);

  const toggleSolved = async (row) => {
    if (!user?.id) { toast.error('Link your account ID from your profile first.'); return; }
    setBusyId(row.problemId);
    const nextSolved = row.status !== 'SOLVED';
    try {
      if (nextSolved) {
        await ProgressAPI.markSolved(user.id, row.problemId);
        toast.success('Problem Marked as Solved');
      } else {
        await ProgressAPI.markUnsolved(user.id, row.problemId);
        toast.success('Problem Marked as Unsolved');
      }
      setRows((prev) => prev.map((r) => (r.problemId === row.problemId ? { ...r, status: nextSolved ? 'SOLVED' : 'UNSOLVED' } : r)));
    } catch {
      toast.error('Could not update progress.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Link to="/sheets" className="inline-flex items-center gap-1.5 text-sm text-secondary hover:text-emerald mb-4">
        <ChevronLeft size={15} /> Back to Sheets
      </Link>

      {loading ? (
        <div className="surface border rounded-2xl p-6 mb-6 skeleton h-28" />
      ) : sheet ? (
        <div className="surface border rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-xl font-bold mb-1">{sheet.title}</h1>
              <p className="text-secondary text-sm max-w-2xl">{sheet.description}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-lg font-bold text-emerald">{pct}%</p>
              <p className="text-xs text-secondary">{solvedCount} / {rows.length} solved</p>
            </div>
          </div>
          <div className="h-2 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden mb-4">
            <div className="h-full rounded-full bg-emerald transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="relative max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problems in this sheet…"
              className="w-full rounded-xl border bg-transparent pl-9 pr-4 py-2 text-sm outline-none focus:border-emerald focus-ring"
              style={{ borderColor: 'var(--border)' }}
            />
          </div>
        </div>
      ) : (
        <EmptyState icon={ListChecks} title="Sheet not found" description="It may have been removed by an admin." />
      )}

      {sheet && (
        <>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <FilterSelect label="Difficulty" value={difficulty} onChange={setDifficulty} options={['ALL', 'EASY', 'MEDIUM', 'HARD']} />
            <FilterSelect label="Status" value={status} onChange={setStatus} options={['ALL', 'SOLVED', 'UNSOLVED', 'REVISIT']} />
          </div>

          <div className="surface border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-secondary uppercase tracking-wide border-b" style={{ borderColor: 'var(--border)' }}>
                    <th className="px-4 py-3 w-10"></th>
                    <th className="px-4 py-3">Problem</th>
                    <th className="px-4 py-3">Difficulty</th>
                    <th className="px-4 py-3">Practice</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {loading &&
                    Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)}
                  {!loading && filtered.map((r) => {
                    const isRevisit = revisit.has(r.problemId);
                    const effectiveStatus = isRevisit ? 'REVISIT' : r.status;
                    return (
                      <tr key={r.problemId} className="hover:bg-emerald/5 transition">
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={r.status === 'SOLVED'}
                            disabled={busyId === r.problemId}
                            onChange={() => toggleSolved(r)}
                            className="w-4 h-4 rounded accent-emerald cursor-pointer"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <p className={`font-medium ${r.status === 'SOLVED' ? 'line-through text-secondary' : ''}`}>{r.title}</p>
                        </td>
                        <td className="px-4 py-3"><DifficultyBadge difficulty={r.difficulty} /></td>
                        <td className="px-4 py-3">
                          {r.problemUrl ? (
                            <a href={r.problemUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald hover:underline">
                              Practice on LeetCode <ExternalLink size={12} />
                            </a>
                          ) : (
                            <span className="text-xs text-secondary">No link</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={effectiveStatus}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (val === 'REVISIT') { if (!isRevisit) toggleRevisit(r.problemId); }
                              else {
                                if (isRevisit) toggleRevisit(r.problemId);
                                if (val !== r.status) toggleSolved(r);
                              }
                            }}
                            className="rounded-lg border bg-transparent px-2 py-1.5 text-xs outline-none focus:border-emerald"
                            style={{ borderColor: 'var(--border)' }}
                          >
                            <option value="SOLVED">SOLVED</option>
                            <option value="REVISIT">REVISIT</option>
                            <option value="UNSOLVED">UNSOLVED</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => toggleBookmark(r.problemId)}
                              title="Bookmark"
                              className="p-1.5 rounded-lg hover:bg-amber-500/10"
                            >
                              <Star size={15} className={bookmarks.has(r.problemId) ? 'fill-amber-500 text-amber-500' : 'text-secondary'} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {!loading && filtered.length === 0 && (
              <div className="p-10">
                <EmptyState icon={ListChecks} title="No problems match your filters" description="Try clearing a filter or searching a different term." />
              </div>
            )}
          </div>
        </>
      )}

    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-secondary">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:border-emerald"
        style={{ borderColor: 'var(--border)' }}
      >
        {options.map((o) => <option key={o} value={o}>{o === 'ALL' ? 'All' : o}</option>)}
      </select>
    </label>
  );
}
