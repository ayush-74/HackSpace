import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Star, Clock, MessageSquare, ArrowRight, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ProgressAPI, SheetAPI, ProblemAPI } from '../api/endpoints';
import { SkeletonCard } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

function Ring({ percent }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
      <circle cx="70" cy="70" r={r} fill="none" stroke="var(--border)" strokeWidth="12" />
      <circle
        cx="70" cy="70" r={r} fill="none" stroke="#10B981" strokeWidth="12" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
    </svg>
  );
}

function StatCard({ label, solved, total, color }) {
  const pct = total ? Math.round((solved / total) * 100) : 0;
  return (
    <div className="surface border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-secondary">{label}</span>
        <span className="text-xs font-semibold" style={{ color }}>{pct}%</span>
      </div>
      <p className="text-2xl font-bold mb-3">
        {solved} <span className="text-secondary text-sm font-medium">/ {total}</span>
      </p>
      <div className="h-2 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

// Deterministic pseudo-random heatmap purely for visual texture — the backend has
// no per-day activity log yet, so this isn't tied to real solve dates.
function useHeatmapData() {
  return useMemo(() => {
    const days = [];
    const now = new Date();
    for (let i = 364; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const seed = (d.getDate() * 31 + d.getMonth() * 17) % 10;
      days.push({ date: d, level: seed < 5 ? 0 : seed < 7 ? 1 : seed < 9 ? 2 : 3 });
    }
    return days;
  }, []);
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const heatmap = useHeatmapData();
  const levelColors = ['var(--border)', '#0B4A32', '#10B981', '#22C55E'];

  useEffect(() => {
    if (!user?.id) { setLoading(false); return; }
    let mounted = true;
    (async () => {
      try {
        const [statsRes, sheetsRes] = await Promise.all([
          ProgressAPI.getDifficultyStats(user.id),
          SheetAPI.getAll(),
        ]);
        if (!mounted) return;
        setStats(statsRes.data);
        setSheets(sheetsRes.data || []);
      } catch {
        /* handled by empty state below */
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [user?.id]);

  const [totalProblems, setTotalProblems] = useState(null);
  const [difficultyTotals, setDifficultyTotals] = useState({
    easy: 0,
    medium: 0,
    hard: 0,
  });
  useEffect(() => {
  const fetchProblems = async () => {
    try {
      const res = await ProblemAPI.getAll();
      const problems = res.data || [];

      setTotalProblems(problems.length);

      const totals = {
        easy: 0,
        medium: 0,
        hard: 0,
      };

      problems.forEach((problem) => {
        switch (problem.difficulty?.toUpperCase()) {
          case "EASY":
            totals.easy++;
            break;

          case "MEDIUM":
            totals.medium++;
            break;

          case "HARD":
            totals.hard++;
            break;

          default:
            break;
        }
      });

      setDifficultyTotals(totals);
    } catch (err) {
      console.error(err);
      setTotalProblems(0);
      setDifficultyTotals({
        easy: 0,
        medium: 0,
        hard: 0,
      });
    }
  };

  fetchProblems();
}, []);

  const totalSolved = stats?.totalSolved ?? 0;
  const overallPct =
    totalProblems && totalProblems > 0
        ? Math.round((totalSolved / totalProblems) * 100)
        : 0;

  if (!user?.id) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16">
        <EmptyState
          icon={BookOpen}
          title="We can't find your account ID yet"
          description="Your session doesn't have a linked numeric user ID (the backend has no /me endpoint). Head to your profile to link your account manually."
          action={<Link to="/profile" className="text-sm font-semibold text-emerald hover:underline">Go to Profile →</Link>}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0] || 'coder'} 👋</h1>
          <p className="text-secondary text-sm mt-1">Here's where your DSA prep stands today.</p>
        </div>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="surface border rounded-2xl p-5 flex items-center gap-5">
            <div className="relative shrink-0">
              <Ring percent={overallPct} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold">{overallPct}%</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-secondary mb-1">Overall Completion</p>
              <p className="text-lg font-bold">{totalSolved} / {totalProblems ?? '—'}</p>
              <p className="text-xs text-secondary">Solved</p>
            </div>
          </div>
          <StatCard
  label="Easy Solved"
  solved={stats?.easySolved ?? 0}
  total={difficultyTotals.easy}
  color="#22C55E"
/>

<StatCard
  label="Medium Solved"
  solved={stats?.mediumSolved ?? 0}
  total={difficultyTotals.medium}
  color="#F59E0B"
/>

<StatCard
  label="Hard Solved"
  solved={stats?.hardSolved ?? 0}
  total={difficultyTotals.hard}
  color="#EF4444"
/>
        </div>
      )}

      {sheets[0] && (
        <div className="surface border rounded-2xl p-5 mb-8 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-emerald/10 to-transparent">
          <div>
            <span className="text-xs font-semibold text-emerald uppercase tracking-wide">Continue Practice</span>
            <p className="font-semibold mt-1">{sheets[0].title}</p>
            <p className="text-sm text-secondary">{sheets[0].description || 'Pick up right where you left off.'}</p>
          </div>
          <Link to={`/sheets/${sheets[0].id}`} className="inline-flex items-center gap-2 bg-emerald text-white font-semibold px-4 py-2.5 rounded-xl hover:shadow-glow transition shrink-0">
            Resume Learning <ArrowRight size={15} />
          </Link>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 surface border rounded-2xl p-5">
          <h3 className="font-semibold mb-4">Activity Heatmap</h3>
          <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2">
            {heatmap.map((d, i) => (
              <div
                key={i}
                title={d.date.toDateString()}
                className="w-2.5 h-2.5 rounded-sm"
                style={{ background: levelColors[d.level] }}
              />
            ))}
          </div>
          <p className="text-xs text-secondary mt-3">Last 365 days · illustrative until daily activity logging ships on the backend</p>
        </div>

        <div className="surface border rounded-2xl p-5">
          <h3 className="font-semibold mb-4">Quick Shortcuts</h3>
          <div className="space-y-1">
            <ShortcutRow icon={Star} label="Bookmarked Problems" to="/problems" />
            <ShortcutRow icon={Clock} label="Problems to Revisit" to="/problems" />
            <ShortcutRow icon={MessageSquare} label="Recent Interview Stories" to="/interview-experiences" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ShortcutRow({ icon: Icon, label, to }) {
  return (
    <Link to={to} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald/10 transition text-sm">
      <span className="w-8 h-8 rounded-lg bg-emerald/10 flex items-center justify-center shrink-0">
        <Icon size={15} className="text-emerald" />
      </span>
      <span className="flex-1">{label}</span>
      <ArrowRight size={14} className="text-secondary" />
    </Link>
  );
}
