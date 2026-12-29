"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type CommentRow = {
  id: number;
  name: string;
  roll: string;
  email: string;
  mobile: string;
  message: string;
  approved: boolean;
  createdAt: string;
};

export default function MessagesPage() {
  const [rows, setRows] = useState<CommentRow[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const response = await fetch("/api/admin/messages", { cache: "no-store" });
      if (!response.ok) throw new Error("failed");
      const data = (await response.json()) as { rows?: CommentRow[] };
      setRows(data.rows ?? []);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  async function approve(id: number) {
    try {
      const response = await fetch(`/api/admin/messages/${id}`, { method: "PATCH", cache: "no-store" });
      if (!response.ok) throw new Error("failed");
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, approved: true } : r)));
    } catch {
      /* noop */
    }
  }

  async function remove(id: number) {
    try {
      const response = await fetch(`/api/admin/messages/${id}`, { method: "DELETE", cache: "no-store" });
      if (!response.ok) throw new Error("failed");
      setRows((prev) => prev.filter((r) => r.id !== id));
    } catch {
      /* noop */
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-primary-900">যোগাযোগ বার্তা</h1>
        <p className="text-sm text-muted">
          ওয়েবসাইটে কমিউনিটি সম্পর্কে জমা দেওয়া মন্তব্য দেখুন।
        </p>
      </div>

      {status === "loading" && <p className="text-sm text-muted">লোড হচ্ছে…</p>}
      {status === "error" && (
        <div className="text-sm text-red-300">
          লোড হয়নি।{" "}
          <button type="button" className="underline" onClick={() => void load()}>
            আবার চেষ্টা করুন
          </button>
        </div>
      )}

      {status === "ready" && rows.length === 0 && (
        <p className="text-sm text-muted">কোনো মন্তব্য আসেনি।</p>
      )}

      <div className="grid gap-4">
        {rows.map((row) => (
          <div
            key={row.id}
            className="rounded-card border border-border bg-surface p-5 shadow-card"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-foreground">{row.name}</p>
                <p className="text-xs text-muted">
                  রোল: {row.roll || "—"} · {new Date(row.createdAt).toLocaleString("bn-BD", {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "Asia/Dhaka",
                  })}
                </p>
              </div>
              <span
                className={`rounded-pill px-3 py-1 text-xs font-semibold ${
                  row.approved
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {row.approved ? "অনুমোদিত" : "অপেক্ষমাণ"}
              </span>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm text-foreground/90">{row.message}</p>
            <div className="mt-3 grid gap-1 text-xs text-muted sm:grid-cols-2">
              <span>ইমেইল: {row.email || "—"}</span>
              <span>মোবাইল: {row.mobile || "—"}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {!row.approved && (
                <Button size="sm" onClick={() => void approve(row.id)}>
                  অনুমোদন করুন
                </Button>
              )}
              <Button size="sm" variant="secondary" onClick={() => void remove(row.id)}>
                মুছে ফেলুন
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}