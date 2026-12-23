"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={busy}
      className="flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-control px-3 py-2 text-sm font-medium text-primary-700 transition-colors hover:bg-primary-50 disabled:opacity-60"
    >
      <LogOut className="size-4" />
      <span className="hidden sm:inline">লগআউট</span>
    </button>
  );
}
