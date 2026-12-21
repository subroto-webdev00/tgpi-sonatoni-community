"use client";

import { useMemo, useState } from "react";
import { Inbox, Plus, Search } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/button";
import { getAdminModule } from "@/config/admin";
import Modal from "./Modal";
import ModuleForm, { type SaveResult } from "./ModuleForm";
import { DataTable, ErrorState, PageHeader, Panel, StatCard, TableSkeleton } from "./ui";

/**
 * One page component for every list-style admin module (events, support,
 * resources, gallery, donations, messages, users) and single-record form
 * modules (community info, settings). Content comes from `config/admin.ts`.
 *
 * Wire real data by passing `rows`, `status` and `onSave` from the route file.
 */
export default function ModuleWorkspace({
  moduleKey,
  rows = [],
  status = "ready",
  onSave,
  onRetry,
}: {
  moduleKey: string;
  rows?: Record<string, string>[];
  status?: "loading" | "ready" | "error";
  onSave?: (values: Record<string, string>) => Promise<SaveResult>;
  onRetry?: () => void;
}) {
  const mod = getAdminModule(moduleKey);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => Object.values(r).some((v) => v.toLowerCase().includes(q)));
  }, [rows, query]);

  /* ----- single-record editor (community info, website settings) ----- */
  if (mod.kind === "form") {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <PageHeader title={mod.label} description={mod.description} />
        <Panel>
          <ModuleForm
            idPrefix={mod.key}
            fields={mod.fields ?? []}
            defaults={mod.defaults}
            onSave={onSave}
          />
        </Panel>
      </div>
    );
  }

  /* ----- list module ----- */
  const addButton = mod.addLabel && (
    <Button size="md" onClick={() => setOpen(true)}>
      <Plus className="size-4" /> {mod.addLabel}
    </Button>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader title={mod.label} description={mod.description} actions={addButton} />

      {mod.stats && (
        <div className="grid gap-4 sm:grid-cols-3">
          {mod.stats.map((label, i) => (
            // Only the first card ("total") can be derived from the rows we have.
            <StatCard key={label} label={label} value={i === 0 && status === "ready" && rows.length ? rows.length : null} />
          ))}
        </div>
      )}

      <Panel>
        {status === "loading" ? (
          <TableSkeleton />
        ) : status === "error" ? (
          <ErrorState onRetry={onRetry} />
        ) : rows.length === 0 ? (
          <EmptyState
            icon={<Inbox className="size-6" />}
            title={mod.empty?.title ?? "কোনো তথ্য নেই"}
            description={mod.empty?.description}
            action={addButton}
          />
        ) : (
          <div className="space-y-4">
            <div className="relative max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-primary-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="তালিকায় খুঁজুন…"
                aria-label="তালিকায় খুঁজুন"
                className="w-full rounded-control border border-border bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
            </div>
            {visible.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">“{query}” এর সাথে মিলে এমন কিছু পাওয়া যায়নি।</p>
            ) : (
              <DataTable columns={mod.columns ?? []} rows={visible} />
            )}
          </div>
        )}
      </Panel>

      {mod.addLabel && (
        <Modal open={open} onClose={() => setOpen(false)} title={mod.formTitle ?? mod.addLabel}>
          <ModuleForm
            idPrefix={`${mod.key}-new`}
            fields={mod.fields ?? []}
            onSave={onSave}
            onCancel={() => setOpen(false)}
          />
        </Modal>
      )}
    </div>
  );
}
