"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/**
 * Accessible modal built on the native <dialog>: focus is trapped, Esc closes,
 * and focus returns to the trigger. Clicking the backdrop also closes it.
 */
export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="admin-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-card border border-border bg-surface p-0 shadow-lift backdrop:bg-primary-950/50 backdrop:backdrop-blur-[1px]"
    >
      <div className="h-1 w-full rounded-t-card bg-linear-to-r from-gold-300 via-gold-500 to-gold-300" />
      <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-6">
        <div className="min-w-0">
          <h2 id="admin-modal-title" className="text-lg font-bold text-primary-900">
            {title}
          </h2>
          {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="বন্ধ করুন"
          className="-mr-1.5 grid size-10 shrink-0 place-items-center rounded-control text-muted transition-colors hover:bg-primary-50 hover:text-primary-800"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="max-h-[70dvh] overflow-y-auto px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
        {open && children}
      </div>
    </dialog>
  );
}
