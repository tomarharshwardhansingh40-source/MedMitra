import { NavLink } from 'react-router-dom';
import { BookOpen, Clock, FilePlus2, Home } from 'lucide-react';

const TABS = [
  { to: '/', label: 'Home', Icon: Home, end: true },
  { to: '/analyze', label: 'Analyze', Icon: FilePlus2 },
  { to: '/history', label: 'History', Icon: Clock },
  { to: '/learn', label: 'Learn', Icon: BookOpen },
];

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="no-print fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border)] bg-white/95 px-2 py-1.5 shadow-card backdrop-blur-md dark:bg-[#0a0a1f]/95 md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {TABS.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold transition-colors ${
                isActive
                  ? 'text-indigo-600 dark:text-cyan-300'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'brand-gradient text-white shadow-sm' : ''
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
