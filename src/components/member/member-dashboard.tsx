"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, MessageSquare, Pencil, Send } from "lucide-react";
import type { MemberComment } from "@/lib/db/comments";
import type { Donation, Expense, FinanceSummary } from "@/lib/db/finance";
import { home } from "@/content/home";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export type MemberProfile = {
  name: string;
  roll: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
  email: string;
  createdAt: string;
};

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function MemberDashboard({
  member,
  comments,
  finance,
}: {
  member: MemberProfile;
  comments: MemberComment[];
  finance: {
    summary: FinanceSummary;
    donations: Donation[];
    expenses: Expense[];
  };
}) {
  const { locale } = useLanguage();
  const bn = locale === "bn";
  const d = home.donation;
  const taka = (value: number) =>
    `৳ ${value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  const shortDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-GB");
  };
  const { summary, donations, expenses } = finance;
  const hasData = summary.donationTotal > 0 || summary.expenseTotal > 0;
  const statValues = [summary.donationTotal, summary.expenseTotal, summary.balance];
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [notice, setNotice] = useState("");
  const [logoutBusy, setLogoutBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: member.name,
    department: member.department,
    semester: member.semester,
    shift: member.shift,
    group: member.group,
    whatsapp: member.whatsapp,
    email: member.email,
  });
  const [profileState, setProfileState] = useState<"idle" | "saving" | "ok" | "error">("idle");
  const [profileNotice, setProfileNotice] = useState("");

  const profileInputClass =
    "h-11 w-full rounded-control border border-border bg-surface px-3 text-base text-foreground shadow-soft transition placeholder:text-muted/60 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100 disabled:bg-primary-50";

  function openEdit() {
    setProfile({
      name: member.name,
      department: member.department,
      semester: member.semester,
      shift: member.shift,
      group: member.group,
      whatsapp: member.whatsapp,
      email: member.email,
    });
    setProfileState("idle");
    setProfileNotice("");
    setEditing(true);
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (profileState === "saving") return;
    const trimmed = {
      name: profile.name.trim(),
      department: profile.department.trim(),
      semester: profile.semester.trim(),
      shift: profile.shift.trim(),
      group: profile.group.trim(),
      whatsapp: profile.whatsapp.trim(),
      email: profile.email.trim(),
    };
    const digits = trimmed.whatsapp.replace(/\D/g, "");
    const phoneOk = /^(?:880)?01[3-9]\d{8}$/.test(digits);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email);
    if (
      !trimmed.name ||
      !trimmed.department ||
      !trimmed.semester ||
      !trimmed.shift ||
      !trimmed.group ||
      !phoneOk ||
      !emailOk
    ) {
      setProfileState("error");
      setProfileNotice(
        bn
          ? "সব ঘর সঠিকভাবে পূরণ করুন। সঠিক জিমেইল ও ১১ সংখ্যার হোয়াটসঅ্যাপ নম্বর দিন।"
          : "Fill all fields correctly. Give a valid Gmail and an 11-digit WhatsApp number.",
      );
      return;
    }
    setProfileState("saving");
    try {
      const response = await fetch("/api/member/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
      });
      if (response.status === 409) {
        setProfileState("error");
        setProfileNotice(
          bn
            ? "এই জিমেইল বা হোয়াটসঅ্যাপ নম্বর অন্য এক সদস্যের সাথে আছে।"
            : "This Gmail or WhatsApp number belongs to another member.",
        );
        return;
      }
      if (response.status === 429) {
        setProfileState("error");
        setProfileNotice(
          bn ? "অনেকবার চেষ্টা করেছেন। কিছুক্ষণ পর আবার চেষ্টা করুন।" : "Too many attempts. Try again after a while.",
        );
        return;
      }
      if (response.status === 401) {
        setProfileState("error");
        setProfileNotice(bn ? "সেশন শেষ হয়েছে। আবার লগইন করুন।" : "Session expired. Log in again.");
        return;
      }
      if (!response.ok) throw new Error("failed");
      setProfileState("ok");
      setProfileNotice(bn ? "তথ্য সংরক্ষণ হয়েছে।" : "Info saved.");
      setEditing(false);
      router.refresh();
    } catch {
      setProfileState("error");
      setProfileNotice(
        bn ? "তথ্য সংরক্ষণ হয়নি। আবার চেষ্টা করুন।" : "Info was not saved. Please try again.",
      );
    }
  }


  async function logout() {
    setLogoutBusy(true);
    try {
      const response = await fetch("/api/member/logout", { method: "POST", credentials: "same-origin" });
      if (!response.ok) throw new Error("logout failed");
      router.replace("/");
      router.refresh();
    } catch {
      setLogoutBusy(false);
      setState("error");
      setNotice(bn ? "লগআউট করা যায়নি। আবার চেষ্টা করুন।" : "Could not log out. Try again.");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    if (message.trim().length < 3) {
      setState("error");
      setNotice(bn ? "কমপক্ষে ৩টি অক্ষর লিখুন।" : "Write at least 3 characters.");
      return;
    }

    setState("sending");
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (response.status === 429) {
        setState("error");
        setNotice(bn ? "৬০ মিনিটে সর্বোচ্চ ৭টি বার্তা পাঠানো যাবে। পরে আবার চেষ্টা করুন।" : "You can send up to 7 messages in 60 minutes. Please try later.");
        return;
      }
      if (response.status === 409) {
        setState("error");
        setNotice(bn ? "একই বার্তা অল্প সময়ের মধ্যে আবার পাঠানো হয়েছে।" : "The same comment was sent recently.");
        return;
      }
      if (!response.ok) throw new Error("failed");
      setMessage("");
      setState("ok");
      setNotice(
        bn ? "মন্তব্য জমা হয়েছে। ফুটারের উপরে দেখা যাবে।" : "Comment saved. It shows above the footer.",
      );
      router.refresh();
    } catch {
      setState("error");
      setNotice(
        bn ? "মন্তব্য জমা হয়নি। আবার চেষ্টা করুন।" : "Comment was not saved. Please try again.",
      );
    }
  }

  const details = [
    { label: bn ? "নাম" : "Name", value: member.name },
    { label: bn ? "রোল" : "Roll", value: member.roll },
    { label: bn ? "ডিপার্টমেন্ট" : "Department", value: member.department },
    { label: bn ? "সেমিস্টার" : "Semester", value: member.semester },
    { label: bn ? "শিফট" : "Shift", value: member.shift },
    { label: bn ? "গ্রুপ" : "Group", value: member.group },
    { label: bn ? "জিমেইল" : "Gmail", value: member.email || "—" },
  ];

  return (
    <Section id="member-dashboard" tone="soft">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-card border border-gold-300 bg-linear-to-br from-primary-900 via-primary-800 to-primary-700 p-6 text-white shadow-lift sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-pill bg-gold-400/20 px-3 py-1 text-xs font-semibold text-gold-200">
            <BadgeCheck className="size-4" />
            {bn ? "সদস্য ড্যাশবোর্ড" : "Member dashboard"}
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-snug sm:text-4xl">
            {bn
              ? `স্বাগতম, ${member.name}`
              : `Welcome, ${member.name}`}
          </h1>
          <p className="mt-3 max-w-2xl text-primary-100">
            {bn
              ? `আপনি এখন টিজিপিআই সনাতনী পরিবারের সদস্য। ${formatDate(member.createdAt, locale)} তারিখে আপনার নিবন্ধন সম্পন্ন হয়েছে।`
              : `You are now a member of the TGPI Sonatoni family. Your registration was completed on ${formatDate(member.createdAt, locale)}.`}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/" variant="secondary" size="md">
              {bn ? "ওয়েবসাইটে ফিরুন" : "Back to website"}
            </Button>
            <Button href="/#comments" variant="light" size="md">
              {bn ? "সদস্যদের মন্তব্য দেখুন" : "See member comments"}
            </Button>
            <button type="button" onClick={logout} disabled={logoutBusy} className="inline-flex h-11 items-center rounded-control border border-white/30 px-4 font-semibold text-white transition hover:bg-white/10 disabled:opacity-60">
              {logoutBusy ? (bn ? "লগআউট হচ্ছে…" : "Logging out…") : (bn ? "লগআউট" : "Log out")}
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((item) => (
            <div
              key={item.label}
              className="rounded-card border border-border bg-surface p-4 shadow-soft"
            >
              <p className="text-sm text-muted">{item.label}</p>
              <p className="mt-1 font-semibold text-primary-900">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p
            role="status"
            aria-live="polite"
            className={`text-sm ${profileState === "error" ? "text-red-600" : "text-primary-700"}`}
          >
            {profileNotice}
          </p>
          {!editing && (
            <button
              type="button"
              onClick={openEdit}
              className="inline-flex h-11 items-center gap-2 rounded-control border border-primary-500 px-4 font-semibold text-primary-800 transition hover:bg-primary-50"
            >
              <Pencil className="size-4" />
              {bn ? "নিজের তথ্য আপডেট করুন" : "Update my info"}
            </button>
          )}
        </div>

        {editing && (
          <form
            onSubmit={saveProfile}
            noValidate
            className="mt-4 rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
          >
            <h2 className="text-subheading font-bold text-primary-900">
              {bn ? "নিজের তথ্য আপডেট করুন" : "Update my info"}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {bn
                ? "রোল নম্বর পরিবর্তন করা যায় না। বাকি তথ্য নিজে আপডেট করতে পারবেন।"
                : "Roll number cannot be changed. You can update the other details."}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {([
                { key: "name", label: bn ? "নাম" : "Name", type: "text", autoComplete: "name" },
                { key: "department", label: bn ? "ডিপার্টমেন্ট" : "Department", type: "text", autoComplete: "off" },
                { key: "semester", label: bn ? "সেমিস্টার" : "Semester", type: "text", autoComplete: "off" },
                { key: "shift", label: bn ? "শিফট" : "Shift", type: "text", autoComplete: "off" },
                { key: "group", label: bn ? "গ্রুপ" : "Group", type: "text", autoComplete: "off" },
                { key: "whatsapp", label: bn ? "হোয়াটসঅ্যাপ নম্বর" : "WhatsApp number", type: "tel", autoComplete: "tel" },
                { key: "email", label: bn ? "জিমেইল" : "Gmail", type: "email", autoComplete: "email" },
              ] as const).map((item) => (
                <div key={item.key}>
                  <label htmlFor={`profile-${item.key}`} className="mb-1.5 block text-sm font-medium text-primary-900">
                    {item.label}
                  </label>
                  <input
                    id={`profile-${item.key}`}
                    type={item.type}
                    autoComplete={item.autoComplete}
                    value={profile[item.key]}
                    onChange={(event) => {
                      setProfile((prev) => ({ ...prev, [item.key]: event.target.value }));
                      if (profileState !== "saving") {
                        setProfileState("idle");
                        setProfileNotice("");
                      }
                    }}
                    disabled={profileState === "saving"}
                    className={profileInputClass}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button type="submit" size="md" disabled={profileState === "saving"}>
                {profileState === "saving"
                  ? bn
                    ? "সংরক্ষণ হচ্ছে…"
                    : "Saving…"
                  : bn
                    ? "সংরক্ষণ করুন"
                    : "Save"}
              </Button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                disabled={profileState === "saving"}
                className="inline-flex h-11 items-center rounded-control border border-border px-4 font-semibold text-primary-800 transition hover:bg-primary-50 disabled:opacity-60"
              >
                {bn ? "বাতিল" : "Cancel"}
              </button>
            </div>
          </form>
        )}

        {/* Donation transparency — only for registered members */}
        <div className="mt-8 rounded-card border border-[#493044] bg-[#0C0A12] p-5 text-white shadow-card sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-pink-300">
                {bn ? "শুধু সদস্যদের জন্য" : "Members only"}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                {d.titleFirst[locale]}{" "}
                <span className="bg-gradient-to-r from-pink-300 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {d.titleHighlight[locale]}
                </span>
              </h2>
            </div>
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />
          </div>

          {!hasData && (
            <p className="mt-5 border border-[#493044] bg-[#17151F] px-4 py-3 text-center text-sm text-pink-300">
              {bn
                ? "এখনো কোনো অনুদান বা খরচ নথিভুক্ত হয়নি। হিসাব যোগ হলে এখানে দেখা যাবে।"
                : "No donation or expense has been recorded yet. Figures will appear here once added."}
            </p>
          )}

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {d.stats.map((stat, index) => (
              <div
                key={stat.key}
                className="border border-[#493044] bg-[#17151F] p-4 transition-colors hover:border-[#D946A5]"
              >
                <p className="text-sm text-gray-400">{stat.label[locale]}</p>
                <p className="mt-1 text-2xl font-bold text-white" lang="en">
                  {hasData ? taka(statValues[index]) : "—"}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {[
              {
                title: d.income[locale],
                rows: donations.map((item) => ({
                  key: item.id,
                  date: item.donatedOn,
                  label: item.donor || item.method || "—",
                  amount: item.amount,
                })),
                empty: bn ? "এখনো কোনো অনুদান নেই।" : "No donations recorded yet.",
              },
              {
                title: d.expense[locale],
                rows: expenses.map((item) => ({
                  key: item.id,
                  date: item.spentOn,
                  label: item.title,
                  amount: item.amount,
                })),
                empty: bn ? "এখনো কোনো খরচ নেই।" : "No expenses recorded yet.",
              },
            ].map((ledger) => (
              <div key={ledger.title} className="border border-[#493044] bg-[#17151F] p-4 sm:p-5">
                <h3 className="text-lg font-bold text-white">{ledger.title}</h3>
                {ledger.rows.length === 0 ? (
                  <p className="mt-4 border border-dashed border-[#493044] px-4 py-6 text-center text-sm text-gray-400">
                    {ledger.empty}
                  </p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-400">
                          <th className="py-2 pr-2 font-medium">{d.columns.date[locale]}</th>
                          <th className="px-2 py-2 font-medium">{d.columns.description[locale]}</th>
                          <th className="py-2 pl-2 text-right font-medium">{d.columns.amount[locale]}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ledger.rows.map((row) => (
                          <tr key={row.key} className="border-b border-white/10 text-gray-200 last:border-0">
                            <td className="whitespace-nowrap py-2.5 pr-2">{shortDate(row.date)}</td>
                            <td className="px-2 py-2.5">{row.label}</td>
                            <td className="py-2.5 pl-2 text-right font-semibold text-white">
                              {taka(row.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
          <h2 className="flex items-center gap-2 text-subheading font-bold text-primary-900">
            <MessageSquare className="size-5 text-primary-700" />
            {bn ? "ওয়েবসাইট সম্পর্কে লিখুন" : "Write about our website"}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {bn
              ? "আপনার মন্তব্য ফুটারের উপরে সবাই দেখতে পাবে।"
              : "Everyone can see your comment above the footer."}
          </p>

          <form onSubmit={submit} className="mt-4">
            <label htmlFor="member-comment" className="sr-only">
              {bn ? "মন্তব্য" : "Comment"}
            </label>
            <textarea
              id="member-comment"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (state !== "sending") setState("idle");
              }}
              maxLength={500}
              rows={4}
              disabled={state === "sending"}
              placeholder={
                bn ? "আপনার মতামত লিখুন…" : "Write your opinion…"
              }
              className="w-full rounded-control border border-border bg-surface px-4 py-3 text-base text-foreground shadow-soft transition placeholder:text-muted/60 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100 disabled:bg-primary-50"
            />
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" size="md" disabled={state === "sending"}>
                <Send className="size-4" />
                {state === "sending"
                  ? bn
                    ? "পাঠানো হচ্ছে…"
                    : "Sending…"
                  : bn
                    ? "মন্তব্য জমা দিন"
                    : "Send comment"}
              </Button>
              <p
                role="status"
                aria-live="polite"
                className={`text-sm ${state === "error" ? "text-red-600" : "text-primary-700"}`}
              >
                {notice}
              </p>
            </div>
          </form>

          {comments.length > 0 && (
            <div className="mt-8 border-t border-border pt-6">
              <h3 className="font-semibold text-primary-900">
                {bn ? "আপনার মন্তব্য" : "Your comments"}
              </h3>
              <ul className="mt-3 space-y-3">
                {comments.map((comment) => (
                  <li
                    key={comment.id}
                    className="rounded-control bg-primary-50 px-4 py-3 text-sm text-foreground"
                  >
                    <p>{comment.message}</p>
                    <p className="mt-1 text-xs text-muted">
                      {formatDate(comment.createdAt, locale)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          {bn ? "অন্য সদস্যদের মন্তব্য দেখতে" : "To see other member comments"}{" "}
          <Link href="/#comments" className="font-semibold text-primary-700 underline">
            {bn ? "এখানে ক্লিক করুন" : "click here"}
          </Link>
          .
        </p>
      </div>
    </Section>
  );
}
