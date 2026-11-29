import Card from './ui/Card';
import Skeleton from './ui/Skeleton';

export default function ResultSkeletons() {
  return (
    <div aria-busy="true" aria-label="Loading report results" className="space-y-6">
      <Card>
        <div className="flex items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32 rounded-full" />
            <Skeleton className="h-5 w-3/4 rounded-full" />
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <Skeleton className="h-4 w-28 rounded-full" />
        <Skeleton className="h-4 w-full rounded-full" />
        <Skeleton className="h-4 w-5/6 rounded-full" />
      </Card>

      <Card>
        <div className="grid gap-4 sm:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:col-span-8 sm:grid-cols-4">
            {[0, 1, 2, 3].map((idx) => (
              <Skeleton key={idx} className="h-20 rounded-2xl" />
            ))}
          </div>
          <div className="flex items-center justify-center sm:col-span-4">
            <Skeleton className="h-24 w-24 rounded-full" />
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((idx) => (
          <Card key={idx} padding="p-5" className="space-y-3">
            <div className="flex justify-between">
              <Skeleton className="h-5 w-36 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-2.5 w-full rounded-full" />
          </Card>
        ))}
      </div>
    </div>
  );
}
