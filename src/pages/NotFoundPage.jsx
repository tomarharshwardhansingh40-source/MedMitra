import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Home } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import GradientText from '../components/ui/GradientText';

export default function NotFoundPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <Card padding="p-8 sm:p-10" className="rounded-3xl">
        <motion.p
          animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-6xl font-extrabold"
        >
          <GradientText>404</GradientText>
        </motion.p>
        <h1 className="mt-3 text-xl font-extrabold text-[var(--text)] sm:text-2xl">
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
