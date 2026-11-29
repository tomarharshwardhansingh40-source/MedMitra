import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const ROUTE_LABELS = {
  '/analyze': 'Analyze Report',
  '/report': 'Report Summary',
  '/how-it-works': 'How It Works',
  '/features': 'Features',
  '/learn': 'Health Glossary',
  '/history': 'Session History',
  '/faq': 'FAQ',
  '/about': 'About & Privacy',
  '/contact': 'Contact',
};

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  if (pathname === '/') return null;

  const currentLabel = ROUTE_LABELS[pathname] || 'Page';

  return (
    <nav
      aria-label="Breadcrumb"
      className="no-print mx-auto flex max-w-6xl items-center gap-1.5 px-4 pt-5 text-xs font-medium text-[var(--muted)] sm:px-6"
    >
      <Link to="/" className="inline-flex min-h-[44px] items-center transition-colors hover:text-[var(--primary)]">
        Home
      </Link>
      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="font-semibold text-[var(--text)]">{currentLabel}</span>
    </nav>
  );
}
