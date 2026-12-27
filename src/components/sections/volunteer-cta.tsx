"use client";

import { useEffect, useRef, useState } from "react";
import { HeartIcon } from "@/components/ui/icons";
import { VolunteerForm } from "@/components/sections/volunteer-form";

/**
 * Saraswati Puja hero button. Clicking it opens the volunteer form right here,
 * so the visitor can send name, WhatsApp, semester, shift and group at once.
 */
export function VolunteerCta({
  className,
  label = "স্বেচ্ছাসেবক হিসেবে যুক্ত হন",
  icon = true,
}: {
  className?: string;
  label?: string;
  icon?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          "inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-control bg-primary-700 px-4 py-2.5 text-center text-sm font-semibold leading-tight whitespace-normal text-white shadow-card transition-colors hover:bg-primary-800 sm:h-13 sm:min-h-13 sm:px-7 sm:text-lg"
        }
      >
        {icon ? <HeartIcon className="size-5" /> : null}
        {label}
      </button>

      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === ref.current) setOpen(false);
        }}
        aria-labelledby="volunteer-modal-title"
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-card border border-border bg-surface p-0 text-left shadow-lift backdrop:bg-black/70 backdrop:backdrop-blur-[2px]"
      >
        <div className="h-1 w-full rounded-t-card bg-primary-500" />
        <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-6">
          <div className="min-w-0">
            <h2 id="volunteer-modal-title" className="text-lg font-bold text-primary-900">
              স্বেচ্ছাসেবক হিসেবে যুক্ত হন
            </h2>
            <p className="mt-1 text-sm text-muted">
              নাম, হোয়াটসঅ্যাপ নম্বর, সেমিস্টার, শিফট ও গ্রুপ দিন। তথ্য ডেটাবেসে জমা হবে,
              কমিটি যোগাযোগ করবে।
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="বন্ধ করুন"
            className="-mr-1.5 grid size-10 shrink-0 place-items-center rounded-control text-muted transition-colors hover:bg-primary-50 hover:text-primary-800"
          >
            <span aria-hidden="true" className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>
        <div className="max-h-[70dvh] overflow-y-auto px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
          {open && <VolunteerForm />}
        </div>
      </dialog>
    </>
  );
}
