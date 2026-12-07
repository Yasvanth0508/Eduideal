export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-36 rounded-lg bg-neutral-200 animate-pulse" />
          <div className="h-4 w-52 rounded bg-neutral-100 animate-pulse" />
        </div>
        <div className="h-9 w-28 rounded-md bg-neutral-200 animate-pulse" />
      </div>
      <div className="h-10 w-full rounded-md bg-neutral-100 animate-pulse" />
      <div className="rounded-lg border border-neutral-200 bg-white p-4 space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 rounded bg-neutral-100 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
