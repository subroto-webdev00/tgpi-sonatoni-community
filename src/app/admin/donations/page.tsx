"use client";

import { useCallback, useState } from "react";
import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";
import CrudManager, { type CrudRow } from "@/components/admin/CrudManager";
import { Panel, StatCard } from "@/components/admin/ui";

const taka = (value: number) =>
  `৳ ${value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

const sum = (rows: CrudRow[]) =>
  rows.reduce((total, row) => total + (Number(row.amount) || 0), 0);

export default function DonationsPage() {
  const [donations, setDonations] = useState<CrudRow[]>([]);
  const [expenses, setExpenses] = useState<CrudRow[]>([]);

  const onDonations = useCallback((rows: CrudRow[]) => setDonations(rows), []);
  const onExpenses = useCallback((rows: CrudRow[]) => setExpenses(rows), []);

  const donationTotal = sum(donations);
  const expenseTotal = sum(expenses);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="মোট অনুদান" value={taka(donationTotal)} icon={<ArrowDownCircle className="size-5" />} />
        <StatCard label="মোট খরচ" value={taka(expenseTotal)} icon={<ArrowUpCircle className="size-5" />} />
        <StatCard label="অবশিষ্ট ব্যালেন্স" value={taka(donationTotal - expenseTotal)} icon={<Wallet className="size-5" />} />
      </div>

      <Panel title="অনুদানের হিসাব" description="ব্যালেন্স সবসময় অনুদান ও খরচের প্রকৃত যোগফল থেকে হিসাব হয়।">
        <CrudManager
          title="অনুদান"
          description="প্রতিটি অনুদান আলাদা এন্ট্রি হিসেবে রাখুন।"
          endpoint="/api/admin/donations"
          addLabel="নতুন অনুদান"
          emptyTitle="এখনো কোনো অনুদান নথিভুক্ত হয়নি"
          emptyDescription="অনুদান যোগ করলে স্বচ্ছতা অংশে হিসাব দেখা যাবে।"
          onChange={onDonations}
          fields={[
            { name: "donor", label: "দাতার নাম" },
            { name: "amount", label: "পরিমাণ (৳)", type: "number", required: true },
            { name: "donatedOn", label: "তারিখ", type: "date", required: true },
            {
              name: "method",
              label: "মাধ্যম",
              type: "select",
              options: [
                { value: "বিকাশ", label: "বিকাশ" },
                { value: "নগদ", label: "নগদ" },
                { value: "ব্যাংক", label: "ব্যাংক" },
                { value: "সরাসরি", label: "সরাসরি" },
              ],
            },
            { name: "note", label: "মন্তব্য", type: "textarea" },
          ]}
          columns={[
            { key: "donatedOn", label: "তারিখ" },
            { key: "donor", label: "দাতা" },
            {
              key: "amount",
              label: "পরিমাণ",
              render: (row) => taka(Number(row.amount) || 0),
            },
            { key: "method", label: "মাধ্যম" },
          ]}
        />
      </Panel>

      <Panel title="খরচের হিসাব" description="খরচের প্রমাণ ছবির লিংক যোগ করুন।">
        <CrudManager
          title="খরচ"
          description="প্রতিটি খরচ আলাদা এন্ট্রি হিসেবে রাখুন।"
          endpoint="/api/admin/expenses"
          addLabel="নতুন খরচ"
          emptyTitle="এখনো কোনো খরচ নথিভুক্ত হয়নি"
          emptyDescription="খরচ যোগ করলে স্বচ্ছতা অংশে হিসাব দেখা যাবে।"
          onChange={onExpenses}
          fields={[
            { name: "title", label: "খরচের নাম", required: true },
            { name: "amount", label: "পরিমাণ (৳)", type: "number", required: true },
            { name: "spentOn", label: "তারিখ", type: "date", required: true },
            { name: "description", label: "বিবরণ", type: "textarea" },
            {
              name: "proofs",
              label: "প্রমাণ ছবির লিংক",
              type: "urls",
              help: "প্রতি লাইনে একটি করে ছবির লিংক দিন।",
            },
          ]}
          columns={[
            { key: "spentOn", label: "তারিখ" },
            { key: "title", label: "খরচ" },
            {
              key: "amount",
              label: "পরিমাণ",
              render: (row) => taka(Number(row.amount) || 0),
            },
            {
              key: "proofs",
              label: "প্রমাণ",
              render: (row) => {
                const proofs = Array.isArray(row.proofs) ? row.proofs : [];
                return proofs.length > 0 ? `${proofs.length}টি ছবি` : "—";
              },
            },
          ]}
        />
      </Panel>
    </div>
  );
}
