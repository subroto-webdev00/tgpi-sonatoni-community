"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Loader2, Search, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ErrorState, Notice, PageHeader, Panel, StatCard, StatusBadge, TableSkeleton } from "@/components/admin/ui";

type Row = {
  id: number;
  name: string;
  roll: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
  email: string;
  status: string;
  volunteer: boolean;
  createdAt: string;
};

const statusLabel: Record<string, string> = {
  pending: "অপেক্ষমাণ",
  approved: "অনুমোদিত",
  rejected: "বাতিল",
};

export default function VolunteersPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [group, setGroup] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setStatus("loading");
    const params = new URLSearchParams({ q: query, department, semester, group });
    try {
      const response = await fetch(`/api/admin/volunteers?${params.toString()}`, {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("failed");
      const data = (await response.json()) as { rows?: Row[] };
      setRows(data.rows ?? []);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [query, department, semester, group]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 250);
    return () => window.clearTimeout(timer);
  }, [load]);

  const departments = useMemo(
    () => Array.from(new Set(rows.map((row) => row.department).filter(Boolean))),
    [rows],
  );
  const groups = useMemo(
    () => Array.from(new Set(rows.map((row) => row.group).filter(Boolean))),
    [rows],
  );

  async function act(row: Row, action: "approve" | "reject" | "delete") {
    if (action === "delete" && !window.confirm("এই রেকর্ডটি মুছে ফেলবেন?")) return;
    setBusyId(row.id);
    try {
      const response =
        action === "delete"
          ? await fetch(`/api/admin/volunteers/${row.id}`, { method: "DELETE" })
          : await fetch(`/api/admin/volunteers/${row.id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ status: action === "approve" ? "approved" : "rejected" }),
            });
      if (!response.ok) throw new Error("failed");
      setNotice(
        action === "delete" ? "রেকর্ড মুছে ফেলা হয়েছে।" : "অবস্থা হালনাগাদ হয়েছে।",
      );
      await load();
    } catch {
      setNotice("কাজটি সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setBusyId(null);
    }
  }

  function exportCsv() {
    const header = ["নাম", "রোল", "বিভাগ", "সেমিস্টার", "শিফট", "গ্রুপ", "জিমেইল", "হোয়াটসঅ্যাপ", "অবস্থা", "স্বেচ্ছাসেবক", "তারিখ"];
    const lines = rows.map((row) =>
      [
        row.name,
        row.roll,
        row.department,
        row.semester,
        row.shift,
        row.group,
        row.email,
        row.whatsapp,
        statusLabel[row.status] ?? row.status,
        row.volunteer ? "হ্যাঁ" : "না",
        new Date(row.createdAt).toLocaleDateString("en-GB"),
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob(["\uFEFF" + [header.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tpi-volunteers.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const volunteers = rows.filter((row) => row.volunteer).length;
  const pending = rows.filter((row) => row.status === "pending").length;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title="স্বেচ্ছাসেবক ও সদস্য"
        description="নিবন্ধিত সদস্য ও স্বেচ্ছাসেবকদের তালিকা, অনুমোদন ও রপ্তানি।"
        actions={
          <Button variant="outline" onClick={exportCsv} disabled={rows.length === 0}>
            CSV রপ্তানি
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="মোট নিবন্ধন" value={rows.length} />
        <StatCard label="স্বেচ্ছাসেবক" value={volunteers} />
        <StatCard label="অপেক্ষমাণ" value={pending} />
      </div>

      {notice && (
        <Notice tone="success" title={notice}>
          <button type="button" className="underline" onClick={() => setNotice(null)}>
            বন্ধ করুন
          </button>
        </Notice>
      )}

      <Panel>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-primary-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="নাম বা রোল"
              aria-label="নাম বা রোল খুঁজুন"
              className="w-full rounded-control border border-border bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary-500 focus:outline-none"
            />
          </div>
          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            aria-label="বিভাগ"
            className="rounded-control border border-border bg-surface px-3 py-2 text-sm"
          >
            <option value="">সব বিভাগ</option>
            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={semester}
            onChange={(event) => setSemester(event.target.value)}
            aria-label="সেমিস্টার"
            className="rounded-control border border-border bg-surface px-3 py-2 text-sm"
          >
            <option value="">সব সেমিস্টার</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <option key={item} value={String(item)}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={group}
            onChange={(event) => setGroup(event.target.value)}
            aria-label="গ্রুপ"
            className="rounded-control border border-border bg-surface px-3 py-2 text-sm"
          >
            <option value="">সব গ্রুপ</option>
            {groups.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          {status === "loading" ? (
            <TableSkeleton />
          ) : status === "error" ? (
            <ErrorState onRetry={() => void load()} />
          ) : rows.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">কোনো নিবন্ধন পাওয়া যায়নি।</p>
          ) : (
            <div className="overflow-x-auto rounded-control border border-border">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="bg-primary-100 text-xs font-semibold text-primary-300">
                  <tr>
                    {["নাম", "রোল", "বিভাগ", "সেমিস্টার", "শিফট", "গ্রুপ", "জিমেইল", "হোয়াটসঅ্যাপ", "তারিখ", "অবস্থা", "কাজ"].map(
                      (label) => (
                        <th key={label} scope="col" className="whitespace-nowrap px-4 py-3">
                          {label}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map((row) => (
                    <tr key={row.id} className="hover:bg-primary-100/60">
                      <td className="px-4 py-3 font-medium text-primary-900">
                        {row.name}
                        {row.volunteer && (
                          <span className="ml-2 rounded-full bg-primary-500/15 px-2 py-0.5 text-[11px] text-primary-500">
                            স্বেচ্ছাসেবক
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-muted">{row.roll || "—"}</td>
                      <td className="px-4 py-3 text-muted">{row.department}</td>
                      <td className="px-4 py-3 text-muted">{row.semester}</td>
                      <td className="px-4 py-3 text-muted">{row.shift || "—"}</td>
                      <td className="px-4 py-3 text-muted">{row.group}</td>
                      <td className="px-4 py-3 text-muted" lang="en">
                        {row.email || "—"}
                      </td>
                      <td className="px-4 py-3 text-muted" lang="en">
                        {row.whatsapp}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {new Date(row.createdAt).toLocaleDateString("en-GB")}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge value={statusLabel[row.status] ?? row.status} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => void act(row, "approve")}
                            disabled={busyId === row.id}
                            aria-label="অনুমোদন"
                            className="grid size-10 shrink-0 place-items-center rounded-control text-emerald-300 hover:bg-emerald-500/10"
                          >
                            <Check className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void act(row, "reject")}
                            disabled={busyId === row.id}
                            aria-label="বাতিল"
                            className="grid size-10 shrink-0 place-items-center rounded-control text-amber-300 hover:bg-amber-500/10"
                          >
                            <X className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void act(row, "delete")}
                            disabled={busyId === row.id}
                            aria-label="মুছুন"
                            className="grid size-10 shrink-0 place-items-center rounded-control text-red-300 hover:bg-red-500/10"
                          >
                            {busyId === row.id ? (
                              <Loader2 className="size-4 animate-spin" />
                            ) : (
                              <Trash2 className="size-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Panel>
    </div>
  );
}
