export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div className="h-16 border-b border-neutral-200 bg-white px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="h-7 w-32 rounded-lg bg-neutral-200 animate-pulse" />
        <div className="h-8 w-8 rounded-full bg-neutral-200 animate-pulse" />
      </div>
      <main className="w-full px-4 sm:px-6 lg:px-8 py-10 flex-1 space-y-8">
        <div className="space-y-2">
          <div className="h-8 w-56 rounded-lg bg-neutral-200 animate-pulse" />
          <div className="h-4 w-96 max-w-full rounded bg-neutral-100 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 rounded-3xl border border-neutral-200 bg-neutral-50/60 p-6 animate-pulse"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
