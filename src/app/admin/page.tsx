import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Images,
  UserPlus,
  Users,
  UsersRound,
  Wallet,
} from "lucide-react";
import QuickNoticeForm from "@/components/admin/QuickNoticeForm";
import { PageHeader, Panel, StatCard, TableSkeleton } from "@/components/admin/ui";
import { adminModules } from "@/config/admin";
import { countRegistrationsByKind, listVolunteers } from "@/lib/db/volunteers";
import { countCommitteeMembers } from "@/lib/db/committee";
import { countGalleryMedia } from "@/lib/db/gallery";
import { getFinanceSummary } from "@/lib/db/finance";

const taka = (value: number) =>
  `৳ ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

const shortcuts = adminModules.filter((module) => module.kind !== "dashboard");

async function DashboardContent() {
  const [registrations, committee, gallery, finance, recent] = await Promise.all([
    countRegistrationsByKind().catch(() => ({ total: 0, volunteers: 0, pending: 0 })),
    countCommitteeMembers().catch(() => 0),
    countGalleryMedia().catch(() => ({ images: 0, videos: 0 })),
    getFinanceSummary(),
    listVolunteers().then((rows) => rows.slice(0, 6)),
  ]);

  const stats: { label: string; value: number | string; icon: ReactNode }[] = [
    { label: "মোট নিবন্ধন", value: registrations.total, icon: <Users className="size-5" /> },
    { label: "স্বেচ্ছাসেবক", value: registrations.volunteers, icon: <UserPlus className="size-5" /> },
    { label: "কমিটি সদস্য", value: committee, icon: <UsersRound className="size-5" /> },
    { label: "গ্যালারি ছবি", value: gallery.images, icon: <Images className="size-5" /> },
    { label: "গ্যালারি ভিডিও", value: gallery.videos, icon: <Images className="size-5" /> },
    { label: "মোট অনুদান", value: taka(finance.donationTotal), icon: <Wallet className="size-5" /> },
    { label: "মোট খরচ", value: taka(finance.expenseTotal), icon: <Wallet className="size-5" /> },
    { label: "অবশিষ্ট ব্যালেন্স", value: taka(finance.balance), icon: <Wallet className="size-5" /> },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="সাম্প্রতিক নিবন্ধন" className="lg:col-span-2">
          {recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">
              এখনো কোনো নিবন্ধন নেই। ওয়েবসাইটের যোগদান ফর্ম থেকে নিবন্ধন এলে এখানে দেখা যাবে।
            </p>
          ) : (
            <div className="overflow-x-auto rounded-control border border-border">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-primary-100 text-xs font-semibold text-primary-300">
                  <tr>
                    {["নাম", "বিভাগ", "তারিখ", "ধরন"].map((label) => (
                      <th key={label} scope="col" className="px-4 py-3">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recent.map((row) => (
                    <tr key={row.id} className="hover:bg-primary-100/60">
                      <td className="px-4 py-3 font-medium text-primary-900">{row.name}</td>
                      <td className="px-4 py-3 text-muted">{row.department}</td>
                      <td className="px-4 py-3 text-muted">
                        {new Date(row.createdAt).toLocaleDateString("en-GB")}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {row.volunteer ? "স্বেচ্ছাসেবক" : "সদস্য"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Link
            href="/admin/volunteers"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-500 hover:underline"
          >
            সব নিবন্ধন দেখুন <ArrowUpRight className="size-4" />
          </Link>
        </Panel>

        <Panel title="দ্রুত নোটিশ">
          <QuickNoticeForm />
        </Panel>
      </div>

      <Panel title="সব মডিউল" description="যেকোনো অংশে সরাসরি যান।">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shortcuts.map(({ href, label, icon: Icon, description }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full items-start gap-3 rounded-control border border-border p-3.5 transition-all duration-200 hover:border-primary-500/50 hover:bg-primary-100/60"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary-500/15 text-primary-500 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 text-sm font-bold text-primary-900">
                    {label}
                    <ArrowUpRight className="size-4 shrink-0 text-primary-300 transition-colors group-hover:text-primary-500" />
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-xs text-muted">{description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader title="ড্যাশবোর্ড" description="কমিউনিটির সার্বিক চিত্র এক নজরে।" />
      <Suspense
        fallback={
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="h-28 rounded-card bg-primary-100" />
              ))}
            </div>
            <TableSkeleton />
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
