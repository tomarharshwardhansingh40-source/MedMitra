import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import GradientText from '../components/ui/GradientText';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <Card padding="p-8 sm:p-10" className="rounded-2xl">
        <p className="text-6xl font-bold">
          <GradientText>404</GradientText>
        </p>
        <h1 className="mt-3 text-xl font-bold text-[var(--text)] sm:text-2xl">
          Page not found
        </h1>
        <p className="mt-2 text-xs text-[var(--muted)] sm:text-sm">
          The page you are looking for doesn’t exist or may have moved.
        </p>
        <div className="mt-6 flex justify-center">
          <Link to="/">
            <Button>
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Go home</span>
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
