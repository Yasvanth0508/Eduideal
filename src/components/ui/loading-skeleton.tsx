import React from "react";

export function BrandSpinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex flex-1 min-h-[280px] w-full flex-col items-center justify-center gap-3 bg-white p-8">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-200 border-t-[#C0222E]" />
      <span className="text-xs font-medium tracking-wide text-neutral-500">
        {label}
      </span>
    </div>
  );
}

export function CardsGridSkeleton() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <div className="h-16 border-b border-neutral-200 bg-white px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="h-7 w-32 rounded-lg bg-neutral-200 animate-pulse" />
        <div className="h-8 w-8 rounded-full bg-neutral-200 animate-pulse" />
      </div>
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 space-y-8">
        <div className="space-y-2.5">
          <div className="h-4 w-36 rounded bg-neutral-100 animate-pulse" />
          <div className="h-8 w-64 rounded-lg bg-neutral-200 animate-pulse" />
          <div className="h-4 w-96 max-w-full rounded bg-neutral-100 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-40 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 animate-pulse"
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export function WorkspaceSkeleton() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="h-16 border-b border-neutral-200 bg-white px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="h-7 w-32 rounded-lg bg-neutral-200 animate-pulse" />
        <div className="h-8 w-8 rounded-full bg-neutral-200 animate-pulse" />
      </div>
      <div className="border-b border-neutral-200 bg-neutral-50/50 px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3 overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-8 w-28 shrink-0 rounded-lg bg-neutral-200/80 animate-pulse"
          />
        ))}
      </div>
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden lg:block border-r border-neutral-200 p-5 space-y-3">
          <div className="h-9 w-full rounded-lg bg-neutral-100 animate-pulse" />
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-9 w-full rounded-lg bg-neutral-100 animate-pulse"
            />
          ))}
        </aside>
        <main className="p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="h-8 w-72 rounded-lg bg-neutral-200 animate-pulse" />
          <div className="h-4 w-full max-w-2xl rounded bg-neutral-100 animate-pulse" />
          <div className="h-4 w-5/6 max-w-xl rounded bg-neutral-100 animate-pulse" />
          <div className="h-48 w-full max-w-3xl rounded-2xl border border-neutral-200 bg-neutral-50/70 animate-pulse" />
        </main>
      </div>
    </div>
  );
}

export function AdminFormSkeleton() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-2">
        <div className="h-4 w-24 rounded bg-neutral-100 animate-pulse" />
        <div className="h-8 w-52 rounded-lg bg-neutral-200 animate-pulse" />
      </div>
      {[1, 2].map((i) => (
        <div
          key={i}
          className="rounded-xl border border-neutral-200 bg-white p-6 space-y-4"
        >
          <div className="h-5 w-36 rounded bg-neutral-200 animate-pulse" />
          <div className="h-10 w-full rounded-md bg-neutral-100 animate-pulse" />
          <div className="h-10 w-full rounded-md bg-neutral-100 animate-pulse" />
        </div>
      ))}
    </div>
  );
}
