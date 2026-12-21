export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse space-y-6" aria-busy="true" aria-label="লোড হচ্ছে">
      <div className="space-y-2">
        <div className="h-8 w-56 rounded-control bg-primary-100" />
        <div className="h-4 w-80 max-w-full rounded-control bg-primary-100/70" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 rounded-card bg-surface shadow-soft ring-1 ring-border" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-72 rounded-card bg-surface shadow-soft ring-1 ring-border lg:col-span-2" />
        <div className="h-72 rounded-card bg-surface shadow-soft ring-1 ring-border" />
      </div>
    </div>
  );
}
