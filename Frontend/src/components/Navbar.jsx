import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Code2, Sun, Moon, Search, ChevronDown, User, StickyNote, Crown, LogOut, Menu, X, Flame,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import PremiumModal from './PremiumModal';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/sheets', label: 'DSA Sheets' },
  { to: '/problems', label: 'All Problems' },
  { to: '/interview-experiences', label: 'Interview Stories' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, isAdmin, isPremium, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [premiumModalOpen, setPremiumModalOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 surface border-b backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-lg shrink-0">
            <span className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-emerald/15">
              <Code2 size={18} className="text-emerald drop-shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
            </span>
            HackSpace
          </Link>
          {isAuthenticated && (
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition ${
                      isActive ? 'text-emerald bg-emerald/10' : 'text-secondary hover:text-current hover:bg-emerald/5'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          )}
        </div>

        {isAuthenticated && (
          <button
            onClick={() => navigate('/problems')}
            className="hidden md:flex items-center gap-2 text-sm text-secondary border rounded-xl px-3 py-2 w-64 hover:border-emerald/50 transition"
          >
            <Search size={15} />
            <span className="flex-1 text-left">Search problems…</span>
            <kbd className="text-[10px] border rounded px-1.5 py-0.5">Ctrl K</kbd>
          </button>
        )}

        <div className="flex items-center gap-2 sm:gap-3">

          {/* {isAuthenticated && (
            isPremium ? (
              <div className="hidden sm:flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold bg-emerald/10 border-emerald/30 text-emerald">
                <Crown size={14} /> Premium
              </div>
            ) : (
              <button
                onClick={() => setPremiumModalOpen(true)}
                className="hidden sm:flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold border-amber-500/30 text-amber-500 hover:bg-amber-500/10 transition"
              >
                <Crown size={14} /> Upgrade
              </button>
            )
          )} */}

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center border hover:border-emerald/50 transition focus-ring"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {isAuthenticated ? (
            <div className="relative" ref={ref}>
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full border hover:border-emerald/50 transition focus-ring"
              >
                <span className="relative w-7 h-7 rounded-full bg-gradient-to-br from-emerald to-electric flex items-center justify-center text-white text-xs font-bold">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-difficulty-easy border-2" style={{ borderColor: 'var(--surface)' }} />
                </span>
                <ChevronDown size={14} className="text-secondary" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 surface border rounded-2xl shadow-xl p-2 animate-toast">
                  <div className="px-3 py-2.5 border-b mb-1" style={{ borderColor: 'var(--border)' }}>
                    <p className="font-semibold text-sm truncate">{user?.name}</p>
                    <p className="text-xs text-secondary truncate">{user?.email}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="inline-block text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full bg-emerald/10 text-emerald">
                        {user?.role || 'USER'}
                      </span>
                      {isPremium && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500">
                          <Crown size={10} /> PREMIUM
                        </span>
                      )}
                    </div>
                  </div>
                  <DropdownItem to="/profile" icon={User} onClick={() => setDropdownOpen(false)}>
                    My Profile & Socials
                  </DropdownItem>
                  <DropdownItem to="/notes" icon={StickyNote} onClick={() => setDropdownOpen(false)}>
                    Notes Library
                  </DropdownItem>
                  {/* {!isPremium && (
                    <button
                      onClick={() => { setDropdownOpen(false); setPremiumModalOpen(true); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-amber-500 hover:bg-amber-500/10 transition"
                    >
                      <Crown size={15} /> Upgrade to Premium
                    </button>
                  )} */}
                  {isAdmin && (
                    <DropdownItem to="/admin" icon={Crown} onClick={() => setDropdownOpen(false)}>
                      👑 Admin Panel
                    </DropdownItem>
                  )}
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-difficulty-hard hover:bg-difficulty-hard/10 transition"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/auth" className="text-sm font-semibold px-3 py-2 rounded-xl hover:bg-emerald/10 transition">
                Sign In
              </Link>
              <Link
                to="/auth?mode=register"
                className="text-sm font-semibold px-4 py-2 rounded-xl bg-emerald text-white hover:shadow-glow transition"
              >
                Get Started
              </Link>
            </div>
          )}

          {isAuthenticated && (
            <button className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center border" onClick={() => setMobileOpen((o) => !o)}>
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          )}
        </div>
      </div>

      {mobileOpen && isAuthenticated && (
        <nav className="lg:hidden border-t px-4 py-3 flex flex-col gap-1" style={{ borderColor: 'var(--border)' }}>
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'text-emerald bg-emerald/10' : 'text-secondary'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}

      <PremiumModal open={premiumModalOpen} onClose={() => setPremiumModalOpen(false)} />
    </header>
  );
}

function DropdownItem({ to, icon: Icon, children, onClick }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm hover:bg-emerald/10 transition">
      <Icon size={15} /> {children}
    </Link>
  );
}
