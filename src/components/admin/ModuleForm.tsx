"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { AdminField } from "@/config/admin";
import { Notice } from "./ui";

export type SaveResult = { ok: true } | { ok: false; message?: string };

const control =
  "w-full rounded-control border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:bg-primary-50 disabled:opacity-70";

/**
 * Generic admin form.
 *
 * Pass `onSave` once a real API exists. Until then the form validates, then
 * says plainly that nothing was saved — it never pretends to succeed.
 */
export default function ModuleForm({
  fields,
  defaults = {},
  submitLabel = "সংরক্ষণ করুন",
  onSave,
  onCancel,
  idPrefix = "f",
}: {
  fields: AdminField[];
  defaults?: Record<string, string>;
  submitLabel?: string;
  onSave?: (values: Record<string, string>) => Promise<SaveResult>;
  onCancel?: () => void;
  idPrefix?: string;
}) {
  const [values, setValues] = useState<Record<string, string>>(defaults);
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState<
    { kind: "idle" } | { kind: "saving" } | { kind: "success" } | { kind: "error"; message?: string } | { kind: "unconnected" }
  >({ kind: "idle" });

  const missing = (f: AdminField) => f.required && (values[f.name] ?? "").trim() === "";
  const saving = state.kind === "saving";

  function set(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (state.kind !== "idle" && state.kind !== "saving") setState({ kind: "idle" });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (fields.some(missing)) return;

    if (!onSave) {
      setState({ kind: "unconnected" });
      return;
    }
    setState({ kind: "saving" });
    try {
      const res = await onSave(values);
      setState(res.ok ? { kind: "success" } : { kind: "error", message: res.message });
    } catch {
      setState({ kind: "error" });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {state.kind === "success" && <Notice tone="success" title="সংরক্ষণ হয়েছে" />}
      {state.kind === "error" && (
        <Notice tone="error" title="সংরক্ষণ করা যায়নি">
          {state.message ?? "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।"}
        </Notice>
      )}
      {state.kind === "unconnected" && (
        <Notice tone="warning" title="তথ্য সংরক্ষিত হয়নি">
          এই অংশের সংরক্ষণ-API এখনো সংযুক্ত হয়নি। সংযুক্ত হলে এই বোতাম থেকেই সংরক্ষণ হবে।
        </Notice>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${idPrefix}-${f.name}`;
          const invalid = touched && missing(f);
          const common = {
            id,
            name: f.name,
            disabled: saving,
            "aria-invalid": invalid || undefined,
            "aria-describedby": f.help || invalid ? `${id}-note` : undefined,
            className: cn(control, invalid && "border-red-400 focus:border-red-500 focus:ring-red-100"),
          };
          const type = f.type ?? "text";

          return (
            <div key={f.name} className={cn(f.wide && "sm:col-span-2")}>
              <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-primary-900">
                {f.label}
                {f.required && <span className="ml-0.5 text-red-600" aria-hidden="true">*</span>}
              </label>

              {type === "textarea" ? (
                <textarea
                  {...common}
                  rows={4}
                  value={values[f.name] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.name, e.target.value)}
                />
              ) : type === "select" ? (
                <select
                  {...common}
                  value={values[f.name] ?? ""}
                  onChange={(e) => set(f.name, e.target.value)}
                >
                  <option value="">বেছে নিন</option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : type === "file" ? (
                <input
                  {...common}
                  type="file"
                  accept={f.accept}
                  onChange={(e) => set(f.name, e.target.files?.[0]?.name ?? "")}
                  className={cn(
                    common.className,
                    "cursor-pointer p-1.5 file:mr-3 file:rounded-control file:border-0 file:bg-primary-100 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-primary-800 hover:file:bg-primary-200",
                  )}
                />
              ) : (
                <input
                  {...common}
                  type={type}
                  value={values[f.name] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.name, e.target.value)}
                />
              )}

              {invalid ? (
                <p id={`${id}-note`} className="mt-1 text-xs text-red-600">
                  {f.label} লিখুন
                </p>
              ) : (
                f.help && (
                  <p id={`${id}-note`} className="mt-1 text-xs text-muted">
                    {f.help}
                  </p>
                )
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button variant="ghost" className="w-full sm:w-auto" onClick={onCancel} disabled={saving}>
            বাতিল
          </Button>
        )}
        <Button type="submit" className="w-full sm:w-auto" disabled={saving}>
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {saving ? "সংরক্ষণ হচ্ছে…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
