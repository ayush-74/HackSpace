import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ArrowRight, CheckCircle2, LineChart, StickyNote, Users, ListChecks,
} from 'lucide-react';
import DifficultyBadge from '../components/DifficultyBadge';

const features = [
  {
    icon: ListChecks,
    title: 'Curated DSA Sheets',
    desc: 'Follow topic-wise sheets like Striver SDE Sheet and Blind 75 with per-problem progress tracking.',
  },
  {
    icon: LineChart,
    title: 'Live Analytics',
    desc: 'Track your solved counts with an Easy / Medium / Hard breakdown as you progress.',
  },
  {
    icon: StickyNote,
    title: 'Developer Notes',
    desc: 'Get access to premium notes to master you technical skills already verified by the industry experts.',
  },
  {
    icon: Users,
    title: 'Real Candidate Stories',
    desc: 'Read and share interview experiences from candidates at top product companies.',
  },
];

const previewRows = [
  { title: 'Two Sum', difficulty: 'EASY', tag: '#HashTable', done: true },
  { title: 'Longest Substring Without Repeating Characters', difficulty: 'MEDIUM', tag: '#SlidingWindow', done: true },
  { title: 'Median of Two Sorted Arrays', difficulty: 'HARD', tag: '#BinarySearch', done: false },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald/10 text-emerald border border-emerald/30 mb-5">
            🚀 Now with interview stories &amp; professional notes
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
            Master Tech. Skills &amp; DSA
            <span className="text-emerald"> Crack Your Dream Tech Role.</span>
          </h1>
          <p className="text-secondary text-lg mb-8 max-w-xl">
            Track Striver SDE Sheets, Blind 75, and curated coding problems with real-time
            analytics, personal notes, and interview stories.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={isAuthenticated ? '/dashboard' : '/auth?mode=register'}
              className="inline-flex items-center gap-2 bg-emerald text-white font-semibold px-5 py-3 rounded-xl hover:shadow-glow transition"
            >
              Get Started for Free <ArrowRight size={16} />
            </Link>
            <Link
              to={isAuthenticated ? '/sheets' : '/auth'}
              className="inline-flex items-center gap-2 border font-semibold px-5 py-3 rounded-xl hover:bg-emerald/10 transition"
            >
              Explore Public Sheets
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-10 text-sm text-secondary">
            <span><strong className="text-current">15,000+</strong> Active Coders</span>
            <span><strong className="text-current">500+</strong> Handpicked Problems</span>
            <span><strong className="text-current">10+</strong> DSA Sheets</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 bg-emerald/20 blur-3xl rounded-full" />
          <div className="relative surface border rounded-2xl shadow-2xl overflow-hidden backdrop-blur">
            <div className="px-5 py-3.5 border-b flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
              <span className="font-semibold text-sm">Striver SDE Sheet · Array Module</span>
              <span className="text-xs text-secondary">45% Completed</span>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {previewRows.map((r) => (
                <div key={r.title} className="flex items-center gap-3 px-5 py-3.5">
                  <CheckCircle2 size={18} className={r.done ? 'text-emerald' : 'text-secondary'} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{r.title}</p>
                    <span className="text-xs text-secondary">{r.tag}</span>
                  </div>
                  <DifficultyBadge difficulty={r.difficulty} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Everything you need to prep, in one place</h2>
          <p className="text-secondary">No more chaotic spreadsheets — just structured, trackable progress.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="surface border rounded-2xl p-6 hover:border-emerald/40 hover:shadow-glow transition">
              <div className="w-11 h-11 rounded-xl bg-emerald/10 flex items-center justify-center mb-4">
                <f.icon size={20} className="text-emerald" />
              </div>
              <h3 className="font-semibold mb-1.5">{f.title}</h3>
              <p className="text-sm text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="surface border rounded-2xl p-10 text-center bg-gradient-to-br from-emerald/10 to-electric/10">
          <h2 className="text-2xl font-bold mb-2">Ready to structure your prep?</h2>
          <p className="text-secondary mb-6">Join thousands of coders tracking their Tech. journey on HackSpace.</p>
          <Link
            to={isAuthenticated ? '/dashboard' : '/auth?mode=register'}
            className="inline-flex items-center gap-2 bg-emerald text-white font-semibold px-6 py-3 rounded-xl hover:shadow-glow transition"
          >
            Create Free Account <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
