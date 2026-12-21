"use client";

import CrudManager, { type CrudRow } from "@/components/admin/CrudManager";
import { StatusBadge } from "@/components/admin/ui";

export default function GalleryPage() {
  return (
    <CrudManager
      title="কার্যক্রম ও গ্যালারি"
      description="ছবি ও ভিডিওর লিংক যোগ করুন। প্রকাশিত মিডিয়া ওয়েবসাইটের গ্যালারিতে দেখা যাবে।"
      endpoint="/api/admin/gallery"
      addLabel="মিডিয়া যোগ করুন"
      formTitle="নতুন মিডিয়া"
      emptyTitle="গ্যালারিতে কিছু নেই"
      emptyDescription="ছবি বা ভিডিওর লিংক যোগ করলে গ্যালারিতে কার্ড আকারে দেখা যাবে।"
      fields={[
        { name: "title", label: "শিরোনাম", required: true },
        {
          name: "kind",
          label: "ধরন",
          type: "select",
          required: true,
          options: [
            { value: "image", label: "ছবি" },
            { value: "video", label: "ভিডিও" },
          ],
        },
        {
          name: "url",
          label: "মিডিয়া লিংক",
          type: "url",
          required: true,
          wide: true,
          placeholder: "https://… (ছবি বা YouTube/Vimeo লিংক)",
        },
        { name: "category", label: "ক্যাটাগরি", placeholder: "যেমন: সরস্বতী পূজা" },
        { name: "displayOrder", label: "প্রদর্শন ক্রম", type: "number" },
        { name: "description", label: "বিবরণ", type: "textarea" },
        { name: "published", label: "প্রকাশ", type: "checkbox", help: "ওয়েবসাইটে দেখান" },
      ]}
      columns={[
        {
          key: "url",
          label: "প্রিভিউ",
          render: (row) =>
            row.kind === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={String(row.url)}
                alt={String(row.title)}
                className="h-12 w-16 rounded object-cover"
                loading="lazy"
              />
            ) : (
              <span className="rounded bg-primary-100 px-2 py-1 text-xs text-primary-300">
                ভিডিও
              </span>
            ),
        },
        { key: "title", label: "শিরোনাম" },
        { key: "category", label: "ক্যাটাগরি" },
        { key: "displayOrder", label: "ক্রম" },
        {
          key: "published",
          label: "অবস্থা",
          render: (row: CrudRow) => (
            <StatusBadge value={row.published ? "প্রকাশিত" : "খসড়া"} />
          ),
        },
      ]}
    />
  );
}
