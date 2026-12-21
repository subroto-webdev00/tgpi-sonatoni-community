"use client";

import CrudManager, { type CrudRow } from "@/components/admin/CrudManager";
import { StatusBadge } from "@/components/admin/ui";

const publishedBadge = (row: CrudRow) => (
  <StatusBadge value={row.published ? "প্রকাশিত" : "খসড়া"} />
);

export default function PujaOrganizersPage() {
  return (
    <CrudManager
      title="পূজা আয়োজকবৃন্দ"
      description="বছর অনুযায়ী পূজা আয়োজকদের তথ্য যোগ করুন। পরিবর্তন সাথে সাথেই ওয়েবসাইটে দেখা যাবে।"
      endpoint="/api/admin/puja-organizers"
      addLabel="নতুন আয়োজক"
      formTitle="পূজা আয়োজকের তথ্য"
      emptyTitle="এখনো কোনো পূজা আয়োজক যোগ করা হয়নি"
      emptyDescription="আয়োজক যোগ করলে নির্বাচিত বছরের নিচে কার্ড আকারে প্রকাশিত হবে।"
      fields={[
        {
          name: "year",
          label: "বছর",
          type: "select",
          required: true,
          options: [
            { value: "2025", label: "২০২৫" },
            { value: "2026", label: "২০২৬" },
          ],
        },
        { name: "name", label: "সদস্যের নাম", required: true },
        { name: "department", label: "বিভাগ" },
        { name: "session", label: "সেশন" },
        { name: "mobile", label: "মোবাইল নম্বর", type: "tel" },
        { name: "displayOrder", label: "প্রদর্শন ক্রম", type: "number", help: "ছোট সংখ্যা আগে দেখাবে।" },
        { name: "imageUrl", label: "ছবির লিংক", type: "url", wide: true, placeholder: "https://… বা /images/…" },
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
        { key: "year", label: "বছর" },
        { key: "name", label: "নাম" },
        { key: "department", label: "বিভাগ" },
        { key: "session", label: "সেশন" },
        { key: "mobile", label: "মোবাইল" },
        { key: "displayOrder", label: "ক্রম" },
        { key: "published", label: "অবস্থা", render: publishedBadge },
      ]}
    />
  );
}
