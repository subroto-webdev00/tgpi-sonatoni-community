export function MemberLoading() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      className="flex min-h-[70svh] flex-1 items-center justify-center bg-primary-50 px-4 py-20"
    >
      <div className="w-full max-w-md rounded-card border border-border bg-surface p-8 text-center shadow-card">
        <span
          aria-hidden="true"
          className="mx-auto block size-10 animate-spin rounded-full border-2 border-pink-400/25 border-t-pink-400"
        />
        <p className="mt-4 text-base font-semibold text-primary-900">
          সদস্য ড্যাশবোর্ড লোড হচ্ছে…
        </p>
        <p className="mt-1 text-sm text-muted">একটু অপেক্ষা করুন।</p>
      </div>
    </main>
  );
}
