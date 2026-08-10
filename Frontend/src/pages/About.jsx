import { Target, TrendingUp, Users2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';

const values = [
  { icon: Target, title: 'Structured Paths', desc: 'Curated, topic-wise sheets instead of scattered spreadsheets and bookmarks.' },
  { icon: TrendingUp, title: 'Real-Time Progress', desc: 'Every solve is tracked instantly so you always know where you stand.' },
  { icon: Users2, title: 'Community Interview Insights', desc: 'Learn from real interview experiences shared by fellow candidates.' },
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="text-center mb-14">
        <h1 className="text-3xl font-bold mb-3">About AlgoTracker</h1>
        <p className="text-secondary max-w-2xl mx-auto">
          Eliminating chaotic spreadsheet tracking for DSA preparation.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mb-14">
        {values.map((v) => (
          <div key={v.title} className="surface border rounded-2xl p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mx-auto mb-4">
              <v.icon size={20} className="text-emerald" />
            </div>
            <h3 className="font-semibold mb-1.5">{v.title}</h3>
            <p className="text-sm text-secondary">{v.desc}</p>
          </div>
        ))}
      </div>

      <div className="surface border rounded-2xl p-6 max-w-md mx-auto text-center">
        <span className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald to-electric flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
          N
        </span>
        <h3 className="font-semibold">Nikhil</h3>
        <p className="text-sm text-secondary mb-4">Creator, AlgoTracker</p>
        <div className="flex items-center justify-center gap-3">
          <a href="#" className="p-2 rounded-lg border hover:bg-emerald/10 transition" style={{ borderColor: 'var(--border)' }}><GithubIcon size={16} /></a>
          <a href="#" className="p-2 rounded-lg border hover:bg-emerald/10 transition" style={{ borderColor: 'var(--border)' }}><LinkedinIcon size={16} /></a>
        </div>
      </div>
    </div>
  );
}
