import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Info, RotateCcw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/* ---------- Page header ---------- */

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold text-primary-900 sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/* ---------- Panel ---------- */

export function Panel({
  title,
  description,
  badge,
  action,
  children,
  className,
}: {
  title?: string;
  description?: string;
  badge?: string;
  action?: { href: string; label: string };
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("rounded-card border border-border bg-surface shadow-soft", className)}
    >
      {title && (
        <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-primary-900">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {badge && (
              <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-medium text-gold-800">
                {badge}
              </span>
            )}
            {action && (
              <Link
                href={action.href}
                className="rounded-control px-2 py-1 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50"
              >
                {action.label}
              </Link>
            )}
          </div>
        </header>
      )}
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

/* ---------- Stat card ---------- */

export function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  /** null means "no data source connected yet". */
  value: number | string | null;
  icon?: ReactNode;
}) {
  return (
    <div className="rounded-card border border-border bg-surface p-5 shadow-soft transition-shadow duration-200 hover:shadow-card">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-muted">{label}</p>
        {icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary-100 text-primary-700">
            {icon}
          </span>
        )}
      </div>
      <p className="mt-3 text-3xl font-bold text-primary-900">{value ?? "—"}</p>
      {value === null && <p className="mt-1 text-xs text-muted">ডেটা সংযুক্ত হয়নি</p>}
    </div>
  );
}

/* ---------- Status badge ---------- */

type Tone = "neutral" | "success" | "warning" | "info" | "danger";

const toneClass: Record<Tone, string> = {
  neutral: "bg-primary-50 text-primary-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-gold-100 text-gold-800",
  info: "bg-sky-50 text-sky-700",
  danger: "bg-red-50 text-red-700",
};

const statusTone: Record<string, Tone> = {
  প্রকাশিত: "success",
  সম্পন্ন: "success",
  সক্রিয়: "success",
  পঠিত: "neutral",
  খসড়া: "neutral",
  নতুন: "info",
  অপঠিত: "info",
  প্রক্রিয়াধীন: "warning",
  অপেক্ষমাণ: "warning",
  নিষ্ক্রিয়: "danger",
  বাতিল: "danger",
};

export function StatusBadge({ value }: { value: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
        toneClass[statusTone[value] ?? "neutral"],
      )}
    >
      {value}
    </span>
  );
}

/* ---------- Inline notice (success / error / warning / info) ---------- */

const noticeStyle: Record<"success" | "error" | "warning" | "info", { box: string; icon: ReactNode }> = {
  success: { box: "border-emerald-200 bg-emerald-50 text-emerald-800", icon: <CheckCircle2 className="size-4.5" /> },
  error: { box: "border-red-200 bg-red-50 text-red-700", icon: <AlertTriangle className="size-4.5" /> },
  warning: { box: "border-gold-300 bg-gold-50 text-gold-900", icon: <TriangleAlert className="size-4.5" /> },
  info: { box: "border-primary-200 bg-primary-50 text-primary-800", icon: <Info className="size-4.5" /> },
};

export function Notice({
  tone = "info",
  title,
  children,
}: {
  tone?: keyof typeof noticeStyle;
  title?: string;
  children?: ReactNode;
}) {
  const s = noticeStyle[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2.5 rounded-control border px-4 py-3 text-sm", s.box)}
    >
      <span className="mt-0.5 shrink-0">{s.icon}</span>
      <div className="min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={title ? "mt-0.5" : undefined}>{children}</div>}
      </div>
    </div>
  );
}

/* ---------- Data table ---------- */

export interface TableColumn {
  key: string;
  label: string;
  badge?: boolean;
}

export function DataTable({
  columns,
  rows,
}: {
  columns: TableColumn[];
  rows: Record<string, string>[];
}) {
  return (
    <div className="overflow-x-auto rounded-control border border-border">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-primary-50 text-xs font-semibold text-primary-800">
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" className="whitespace-nowrap px-4 py-3">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r, i) => (
            <tr key={i} className="transition-colors hover:bg-primary-50/60">
              {columns.map((c, ci) => (
                <td
                  key={c.key}
                  className={cn("px-4 py-3", ci === 0 ? "font-medium text-primary-900" : "text-muted")}
                >
                  {c.badge && r[c.key] ? <StatusBadge value={r[c.key]} /> : (r[c.key] ?? "—")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Loading + error states ---------- */

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="animate-pulse space-y-2" aria-busy="true" aria-label="লোড হচ্ছে">
      <div className="h-10 rounded-control bg-primary-100" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-12 rounded-control bg-primary-50" />
      ))}
    </div>
  );
}

export function ErrorState({
  title = "তথ্য লোড করা যায়নি",
  description = "অনুগ্রহ করে আবার চেষ্টা করুন।",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-card border border-red-200 bg-red-50/50 px-6 py-12 text-center"
    >
      <div className="mb-4 grid size-14 place-items-center rounded-full bg-red-100 text-red-600">
        <AlertTriangle className="size-7" />
      </div>
      <h3 className="text-base font-bold text-primary-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-5" onClick={onRetry}>
          <RotateCcw className="size-4" /> আবার চেষ্টা করুন
        </Button>
      )}
    </div>
  );
}
