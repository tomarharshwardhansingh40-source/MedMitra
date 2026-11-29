export default function ResultSkeletons() {
  return (
    <div aria-busy="true" aria-label="Loading report results" className="space-y-6">
      {/* Status banner skeleton */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="skeleton-shimmer h-12 w-12 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <div className="skeleton-shimmer h-4 w-32 rounded-full" />
            <div className="skeleton-shimmer h-5 w-3/4 rounded-full" />
          </div>
        </div>
      </div>

      {/* Summary card skeleton */}
      <div className="glass-card space-y-3 rounded-2xl p-6">
        <div className="skeleton-shimmer h-4 w-28 rounded-full" />
        <div className="skeleton-shimmer h-4 w-full rounded-full" />
        <div className="skeleton-shimmer h-4 w-5/6 rounded-full" />
      </div>

      {/* Stats row skeleton */}
      <div className="glass-card grid gap-4 rounded-2xl p-6 sm:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 sm:col-span-8 sm:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="skeleton-shimmer h-20 rounded-2xl" />
          ))}
        </div>
        <div className="flex items-center justify-center sm:col-span-4">
          <div className="skeleton-shimmer h-24 w-24 rounded-full" />
        </div>
      </div>

      {/* Parameter cards skeleton */}
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="glass-card space-y-3 rounded-2xl p-5">
            <div className="flex justify-between">
              <div className="skeleton-shimmer h-5 w-36 rounded-full" />
              <div className="skeleton-shimmer h-6 w-16 rounded-full" />
            </div>
            <div className="skeleton-shimmer h-7 w-24 rounded-full" />
            <div className="skeleton-shimmer h-2.5 w-full rounded-full" />
          </div>
        ))}
      </div>

      {/* Doctor questions + lifestyle skeleton */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card space-y-3 rounded-2xl p-6 lg:col-span-7">
          <div className="skeleton-shimmer h-5 w-48 rounded-full" />
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="skeleton-shimmer h-12 w-full rounded-xl" />
          ))}
        </div>
        <div className="glass-card space-y-3 rounded-2xl p-6 lg:col-span-5">
          <div className="skeleton-shimmer h-5 w-40 rounded-full" />
          <div className="skeleton-shimmer h-28 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
