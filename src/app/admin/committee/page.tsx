"use client";

import CrudManager, { type CrudRow } from "@/components/admin/CrudManager";
import { StatusBadge } from "@/components/admin/ui";

const publishedBadge = (row: CrudRow) => (
  <StatusBadge value={row.published ? "প্রকাশিত" : "খসড়া"} />
);

export default function CommitteePage() {
  return (
    <CrudManager
      title="কমিটি ব্যবস্থাপনা"
      description="পূজা পরিচালনা কমিটির সদস্য যোগ করুন। পরিবর্তন সাথে সাথেই ওয়েবসাইটে দেখা যাবে।"
      endpoint="/api/admin/committee"
      addLabel="নতুন সদস্য"
      formTitle="কমিটি সদস্যের তথ্য"
      emptyTitle="এখনো কোনো কমিটি সদস্য যোগ করা হয়নি"
      emptyDescription="সদস্য যোগ করলে ‘আমাদের সম্পর্কে’ অংশের পরে কার্ড আকারে প্রকাশিত হবে।"
      fields={[
        { name: "name", label: "সদস্যের নাম", required: true },
        { name: "designation", label: "পদবি", required: true },
        { name: "mobile", label: "মোবাইল নম্বর", type: "tel" },
        { name: "displayOrder", label: "প্রদর্শন ক্রম", type: "number", help: "ছোট সংখ্যা আগে দেখাবে।" },
        { name: "imageUrl", label: "ছবির লিংক", type: "url", wide: true, placeholder: "https://…" },
        {
          name: "published",
          label: "প্রকাশ",
          type: "checkbox",
          help: "ওয়েবসাইটে দেখান",
        },
      ]}
      columns={[
        {
          key: "imageUrl",
          label: "ছবি",
          render: (row) =>
            row.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={String(row.imageUrl)}
                alt={String(row.name)}
                className="size-10 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-10 place-items-center rounded-full bg-primary-100 text-xs text-muted">
                ছবি নেই
              </span>
            ),
        },
        { key: "name", label: "নাম" },
        { key: "designation", label: "পদবি" },
        { key: "mobile", label: "মোবাইল" },
        { key: "displayOrder", label: "ক্রম" },
        { key: "published", label: "অবস্থা", render: publishedBadge },
      ]}
    />
  );
}
