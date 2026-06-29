export function DashboardSkeleton() {
  return (
    <div className="space-y-8 p-6 lg:p-8">
      <div className="h-24 rounded-card bg-white/5" />
      <div className="grid gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-32 rounded-card bg-white/5" />)}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-72 rounded-card bg-white/5" />
        <div className="h-72 rounded-card bg-white/5" />
      </div>
    </div>
  );
}
