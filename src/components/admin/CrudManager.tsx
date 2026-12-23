"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Loader2, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import Modal from "./Modal";
import { ErrorState, Notice, PageHeader, Panel, TableSkeleton } from "./ui";

export type CrudFieldType =
  | "text"
  | "number"
  | "textarea"
  | "date"
  | "select"
  | "checkbox"
  | "url"
  | "tel"
  /** One URL per line; saved as a string array. */
  | "urls";

export type CrudField = {
  name: string;
  label: string;
  type?: CrudFieldType;
  required?: boolean;
  wide?: boolean;
  help?: string;
  placeholder?: string;
  options?: { value: string; label: string }[];
};

export type CrudRow = Record<string, unknown>;

export type CrudColumn = {
  key: string;
  label: string;
  render?: (row: CrudRow) => ReactNode;
};

type Values = Record<string, string>;

const control =
  "w-full rounded-control border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 disabled:opacity-60";

function initialValues(fields: CrudField[], row?: CrudRow): Values {
  const values: Values = {};
  for (const field of fields) {
    const raw = row?.[field.name];
    if (field.type === "checkbox") {
      // New rows start checked (published); only an explicit false stays false.
      values[field.name] = raw === false ? "false" : "true";
    } else if (field.type === "urls") {
      values[field.name] = Array.isArray(raw) ? raw.join("\n") : "";
    } else if (raw === undefined || raw === null) {
      values[field.name] = "";
    } else {
      values[field.name] = String(raw);
    }
  }
  return values;
}

function toPayload(fields: CrudField[], values: Values): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  for (const field of fields) {
    const value = values[field.name] ?? "";
    if (field.type === "number") payload[field.name] = Number(value) || 0;
    else if (field.type === "checkbox") payload[field.name] = value === "true";
    else if (field.type === "urls")
      payload[field.name] = value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    else payload[field.name] = value.trim();
  }
  return payload;
}

/**
 * Reusable admin CRUD screen: list, search, create, edit, delete against a
 * real API endpoint (`GET` list, `POST` create, `PATCH`/`DELETE` `${endpoint}/:id`).
 */
export default function CrudManager({
  title,
  description,
  endpoint,
  fields,
  columns,
  addLabel = "নতুন যোগ করুন",
  formTitle,
  emptyTitle,
  emptyDescription,
  onChange,
  headerExtra,
}: {
  title: string;
  description?: string;
  endpoint: string;
  fields: CrudField[];
  columns: CrudColumn[];
  addLabel?: string;
  formTitle?: string;
  emptyTitle: string;
  emptyDescription?: string;
  onChange?: (rows: CrudRow[]) => void;
  headerExtra?: ReactNode;
}) {
  const [rows, setRows] = useState<CrudRow[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CrudRow | null>(null);
  const [values, setValues] = useState<Values>(() => initialValues(fields));
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      if (!response.ok) throw new Error("request failed");
      const data = (await response.json()) as { rows?: CrudRow[] };
      setRows(data.rows ?? []);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [endpoint]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(id);
  }, [load]);

  useEffect(() => {
    onChange?.(rows);
  }, [rows, onChange]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      Object.values(row).some((value) => String(value ?? "").toLowerCase().includes(q)),
    );
  }, [rows, query]);

  function startCreate() {
    setEditing(null);
    setValues(initialValues(fields));
    setFormError(null);
    setOpen(true);
  }

  function startEdit(row: CrudRow) {
    setEditing(row);
    setValues(initialValues(fields, row));
    setFormError(null);
    setOpen(true);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;

    for (const field of fields) {
      if (field.required && (values[field.name] ?? "").trim() === "") {
        setFormError(`“${field.label}” পূরণ করুন।`);
        return;
      }
    }

    setSaving(true);
    setFormError(null);
    try {
      const id = editing ? Number(editing.id) : null;
      const response = await fetch(id ? `${endpoint}/${id}` : endpoint, {
        method: id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toPayload(fields, values)),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "সংরক্ষণ ব্যর্থ হয়েছে");
      }
      setOpen(false);
      setNotice(editing ? "পরিবর্তন সংরক্ষিত হয়েছে।" : "নতুন তথ্য যোগ হয়েছে।");
      await load();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "সংরক্ষণ ব্যর্থ হয়েছে");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(row: CrudRow) {
    const id = Number(row.id);
    if (!id) return;
    if (!window.confirm("এই তথ্যটি স্থায়ীভাবে মুছে ফেলবেন?")) return;
    setDeletingId(id);
    try {
      const response = await fetch(`${endpoint}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("delete failed");
      await load();
      setNotice("তথ্য মুছে ফেলা হয়েছে।");
    } catch {
      setNotice("মুছে ফেলা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            {headerExtra}
            <Button onClick={startCreate} className="w-full sm:w-auto">
              <Plus className="size-4" /> {addLabel}
            </Button>
          </div>
        }
      />

      {notice && (
        <Notice tone="success" title={notice}>
          <button type="button" className="underline" onClick={() => setNotice(null)}>
            বন্ধ করুন
          </button>
        </Notice>
      )}

      <Panel>
        {status === "loading" ? (
          <TableSkeleton />
        ) : status === "error" ? (
          <ErrorState onRetry={() => void load()} />
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <h3 className="text-base font-bold text-primary-900">{emptyTitle}</h3>
            {emptyDescription && <p className="mt-1 max-w-md text-sm text-muted">{emptyDescription}</p>}
            <Button className="mt-5 w-full sm:w-auto" onClick={startCreate}>
              <Plus className="size-4" /> {addLabel}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-primary-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="তালিকায় খুঁজুন…"
                aria-label="তালিকায় খুঁজুন"
                className="w-full rounded-control border border-border bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              />
            </div>

            <div className="overflow-x-auto rounded-control border border-border">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-primary-100 text-xs font-semibold text-primary-300">
                  <tr>
                    {columns.map((column) => (
                      <th key={column.key} scope="col" className="whitespace-nowrap px-4 py-3">
                        {column.label}
                      </th>
                    ))}
                    <th scope="col" className="px-4 py-3 text-right">
                      কাজ
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {visible.map((row) => (
                    <tr key={String(row.id)} className="transition-colors hover:bg-primary-100/60">
                      {columns.map((column) => (
                        <td key={column.key} className="px-4 py-3 text-muted">
                          {column.render ? column.render(row) : String(row[column.key] ?? "—")}
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => startEdit(row)}
                            className="inline-flex min-h-10 items-center justify-center gap-1 rounded-control px-2.5 py-2 text-xs font-semibold text-primary-500 transition-colors hover:bg-primary-500/10"
                          >
                            <Pencil className="size-3.5" /> সম্পাদনা
                          </button>
                          <button
                            type="button"
                            onClick={() => void onDelete(row)}
                            disabled={deletingId === Number(row.id)}
                            className="inline-flex min-h-10 items-center justify-center gap-1 rounded-control px-2.5 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/10 disabled:opacity-50"
                          >
                            {deletingId === Number(row.id) ? (
                              <Loader2 className="size-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="size-3.5" />
                            )}
                            মুছুন
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {visible.length === 0 && (
              <p className="py-6 text-center text-sm text-muted">মিলে এমন কিছু পাওয়া যায়নি।</p>
            )}
          </div>
        )}
      </Panel>

      <Modal open={open} onClose={() => setOpen(false)} title={formTitle ?? title}>
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {formError && <Notice tone="error" title={formError} />}
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => {
              const id = `${endpoint.replace(/\W/g, "-")}-${field.name}`;
              const type = field.type ?? "text";
              return (
                <div key={field.name} className={cn((field.wide || type === "textarea" || type === "urls") && "sm:col-span-2")}>
                  <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-primary-900">
                    {field.label}
                    {field.required && <span className="ml-0.5 text-red-400">*</span>}
                  </label>
                  {type === "textarea" || type === "urls" ? (
                    <textarea
                      id={id}
                      rows={4}
                      value={values[field.name] ?? ""}
                      placeholder={field.placeholder ?? (type === "urls" ? "প্রতি লাইনে একটি ছবির লিংক" : undefined)}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                      }
                      className={control}
                    />
                  ) : type === "select" ? (
                    <select
                      id={id}
                      value={values[field.name] ?? ""}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                      }
                      className={control}
                    >
                      <option value="">বেছে নিন</option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : type === "checkbox" ? (
                    <label className="flex items-center gap-2.5 rounded-control border border-border bg-surface px-3.5 py-2.5 text-sm">
                      <input
                        id={id}
                        type="checkbox"
                        checked={values[field.name] === "true"}
                        onChange={(event) =>
                          setValues((prev) => ({
                            ...prev,
                            [field.name]: event.target.checked ? "true" : "false",
                          }))
                        }
                        className="size-4 accent-primary-500"
                      />
                      {field.help ?? "প্রকাশিত"}
                    </label>
                  ) : (
                    <input
                      id={id}
                      type={type}
                      inputMode={type === "number" ? "decimal" : undefined}
                      value={values[field.name] ?? ""}
                      placeholder={field.placeholder}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                      }
                      className={control}
                    />
                  )}
                  {field.help && type !== "checkbox" && (
                    <p className="mt-1 text-xs text-muted">{field.help}</p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
            <Button variant="ghost" className="w-full sm:w-auto" onClick={() => setOpen(false)} disabled={saving}>
              বাতিল
            </Button>
            <Button type="submit" className="w-full sm:w-auto" disabled={saving}>
              {saving ? <Loader2 className="size-4 animate-spin" /> : null}
              {saving ? "সংরক্ষণ হচ্ছে…" : "সংরক্ষণ করুন"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
