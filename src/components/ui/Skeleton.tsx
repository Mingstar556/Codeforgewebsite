export function SkeletonLine({ className = 'h-4 w-full' }: { className?: string }) {
  return <div className={`cf-skeleton rounded-md ${className}`} aria-hidden="true" />;
}

export function SkeletonCard() {
  return (
    <div
      className="flex flex-col gap-4 rounded-2xl border border-[var(--cf-border)] bg-[var(--cf-bg-elevated)] p-6"
      aria-hidden="true"
    >
      <div className="cf-skeleton h-40 w-full rounded-xl" />
      <SkeletonLine className="h-3 w-24" />
      <SkeletonLine className="h-6 w-3/4" />
      <SkeletonLine className="h-4 w-full" />
      <SkeletonLine className="h-4 w-5/6" />
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-[var(--cf-max-w)] px-5 pb-28 pt-24 sm:px-8"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="flex flex-col gap-4">
        <SkeletonLine className="h-3 w-32" />
        <SkeletonLine className="h-12 w-full max-w-2xl" />
        <SkeletonLine className="h-5 w-full max-w-xl" />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
}
