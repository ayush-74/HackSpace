import { useEffect, useState } from 'react';
import { ListChecks, BookOpen, Users, Briefcase } from 'lucide-react';
import { ProblemAPI, SheetAPI, UserAPI, InterviewExperienceAPI } from '../../api/endpoints';
import { SkeletonCard } from '../../components/Skeleton';

export default function AdminOverview() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const results = await Promise.allSettled([
        ProblemAPI.getAll(),
        SheetAPI.getAll(),
        UserAPI.getAll(),
        InterviewExperienceAPI.getAll(),
      ]);
      if (!mounted) return;
      const [problems, sheets, users, experiences] = results.map((r) => (r.status === 'fulfilled' ? r.value.data.length : 0));
      setCounts({ problems, sheets, users, experiences });
    })();
    return () => { mounted = false; };
  }, []);

  const cards = [
    { label: 'Total Problems', value: counts?.problems, icon: ListChecks, color: '#10B981' },
    { label: 'Total Sheets', value: counts?.sheets, icon: BookOpen, color: '#3B82F6' },
    { label: 'Registered Users', value: counts?.users, icon: Users, color: '#8B5CF6' },
    { label: 'Interview Stories', value: counts?.experiences, icon: Briefcase, color: '#F59E0B' },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {!counts
        ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        : cards.map((c) => (
            <div key={c.label} className="surface border rounded-2xl p-5">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: `${c.color}1a` }}>
                <c.icon size={18} style={{ color: c.color }} />
              </span>
              <p className="text-2xl font-bold mb-0.5">{c.value ?? 0}</p>
              <p className="text-sm text-secondary">{c.label}</p>
            </div>
          ))}
    </div>
  );
}
