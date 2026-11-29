export function Skeleton({ className = 'h-4 w-full rounded-full' }) {
  return <div aria-hidden="true" className={`skeleton-shimmer ${className}`} />;
}

export default Skeleton;
