import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { LayoutDashboard, ListChecks, BookOpen, Users, Crown } from 'lucide-react';
import AdminOverview from './AdminOverview';
import AdminProblems from './AdminProblems';
import AdminSheets from './AdminSheets';
import AdminUsers from './AdminUsers';

const tabs = [
  { to: '/admin', end: true, label: 'Overview Analytics', icon: LayoutDashboard },
  { to: '/admin/problems', label: 'Manage Problems', icon: ListChecks },
  { to: '/admin/sheets', label: 'Manage Sheets', icon: BookOpen },
  { to: '/admin/users', label: 'User Management', icon: Users },
];

export default function AdminPanel() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center gap-2.5 mb-8">
        <span className="w-10 h-10 rounded-xl bg-violet/15 flex items-center justify-center">
          <Crown size={18} className="text-violet" />
        </span>
        <div>
          <h1 className="text-xl font-bold">Admin Control Panel</h1>
          <p className="text-xs text-secondary">Manage problems, sheets, and users across AlgoTracker</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {tabs.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                  isActive ? 'bg-emerald text-white' : 'text-secondary hover:bg-emerald/10 hover:text-current'
                }`
              }
            >
              <t.icon size={16} /> {t.label}
            </NavLink>
          ))}
        </nav>

        <div className="min-w-0">
          <Routes>
            <Route index element={<AdminOverview />} />
            <Route path="problems" element={<AdminProblems />} />
            <Route path="sheets" element={<AdminSheets />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
