import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search, Star, Video, Code2 } from 'lucide-react';
import { ProblemAPI, ProgressAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import DifficultyBadge from '../components/DifficultyBadge';
import { SkeletonRow } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import { useLocalSet } from '../utils/localState';

export default function Problems() {
  const { user } = useAuth();
  const toast = useToast();
  const [problems, setProblems] = useState([]);
  const [solvedIds, setSolvedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('ALL');
  const [bookmarks, toggleBookmark] = useLocalSet(`algotracker_bookmarks_${user?.id ?? 'guest'}`);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await ProblemAPI.getAll();
        if (mounted) setProblems(data || []);
        if (user?.id) {
          try {
            const solvedRes = await ProgressAPI.getSolvedProblems(user.id);
            if (mounted) setSolvedIds(new Set((solvedRes.data || []).map((p) => p.problemId)));
          } catch { /* ignore */ }
        }
      } catch {
        toast.error('Could not load problems.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
    // eslint-disable-next-line
  }, [user?.id]);

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (difficulty !== 'ALL' && p.difficulty !== difficulty) return false;
      return true;
    });
  }, [problems, search, difficulty]);

  const toggle = async (problem) => {
    if (!user?.id) { toast.error('Link your account ID from your profile first.'); return; }
    setBusyId(problem.id);
    const nowSolved = !solvedIds.has(problem.id);
    try {
      if (nowSolved) await ProgressAPI.markSolved(user.id, problem.id);
      else await ProgressAPI.markUnsolved(user.id, problem.id);
      setSolvedIds((prev) => {
        const next = new Set(prev);
        if (nowSolved) next.add(problem.id);
        else next.delete(problem.id);
        return next;
      });
      toast.success(nowSolved ? 'Problem Marked as Solved' : 'Problem Marked as Unsolved');
    } catch {
      toast.error('Could not update progress.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">All Problems</h1>
        <p className="text-secondary text-sm">The full problem repository — filter, search, and track as you go.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title…"
            className="w-full rounded-xl border bg-transparent pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald focus-ring"
            style={{ borderColor: 'var(--border)' }}
          />
        </div>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-emerald"
          style={{ borderColor: 'var(--border)' }}
        >
          {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((o) => <option key={o} value={o}>{o === 'ALL' ? 'All Difficulties' : o}</option>)}
        </select>
      </div>

      <div className="surface border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-secondary uppercase tracking-wide border-b" style={{ borderColor: 'var(--border)' }}>
                <th className="px-4 py-3 w-10"></th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3">Links</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {loading && Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)}
              {!loading && filtered.map((p) => (
                <tr key={p.id} className="hover:bg-emerald/5 transition">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={solvedIds.has(p.id)}
                      disabled={busyId === p.id}
                      onChange={() => toggle(p)}
                      className="w-4 h-4 rounded accent-emerald cursor-pointer"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className={`font-medium ${solvedIds.has(p.id) ? 'line-through text-secondary' : ''}`}>{p.title}</p>
                  </td>
                  <td className="px-4 py-3"><DifficultyBadge difficulty={p.difficulty} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.problemUrl && (
                        <a href={p.problemUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-emerald hover:underline">
                          <Code2 size={13} /> Practice <ExternalLink size={11} />
                        </a>
                      )}
                      {p.youtubeUrl && (
                        <a href={p.youtubeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-difficulty-hard hover:underline">
                          <Video size={13} /> Video
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => toggleBookmark(p.id)} title="Bookmark" className="p-1.5 rounded-lg hover:bg-amber-500/10">
                        <Star size={15} className={bookmarks.has(p.id) ? 'fill-amber-500 text-amber-500' : 'text-secondary'} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && filtered.length === 0 && (
          <div className="p-10">
            <EmptyState title="No problems found" description="Try a different search or filter." />
          </div>
        )}
      </div>

    </div>
  );
}
