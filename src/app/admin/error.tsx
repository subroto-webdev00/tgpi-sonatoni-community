"use client";

import { ErrorState } from "@/components/admin/ui";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto mt-6 max-w-lg">
      <ErrorState
        title="কিছু একটা সমস্যা হয়েছে"
        description="তথ্য লোড করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
        onRetry={reset}
      />
    </div>
  );
}
