import { CommunityActionFrame, communityActionClass } from "@/components/ui/community-action";
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getMemberRegistration } from "@/lib/auth/require-member";
import { listCommentsByMember } from "@/lib/db/comments";
import { getFinanceSummary, listDonations, listExpenses } from "@/lib/db/finance";
import { MemberDashboard } from "@/components/member/member-dashboard";
import { MemberLoading } from "@/components/member/member-loading";
export const metadata: Metadata = { title: "সদস্য ড্যাশবোর্ড | TGPI Sanatani Community", robots: { index: false, follow: false } };
function NotMember() {
  return <main className="flex flex-1 items-center justify-center bg-primary-50 px-4 py-20"><div className="w-full max-w-md rounded-card border border-border bg-surface p-8 text-center shadow-card"><h1 className="text-2xl font-bold text-primary-900">সদস্য ড্যাশবোর্ড</h1><p className="mt-3 text-muted">এই অংশটি শুধু নিবন্ধিত সদস্যদের জন্য। আগে যোগদানের ফর্মে রেজিস্ট্রেশন করুন।</p><div className="mt-6 flex flex-wrap items-center justify-center gap-3"><CommunityActionFrame><Link href="/login" className={communityActionClass}>লগইন করুন</Link></CommunityActionFrame><CommunityActionFrame><Link href="/#join-form" className={communityActionClass}>রেজিস্ট্রেশন করুন</Link></CommunityActionFrame></div></div></main>;
}
async function MemberContent() {
  const member = await getMemberRegistration();
  if (!member) return <NotMember />;
  const [comments, summary, donations, expenses] = await Promise.all([listCommentsByMember(member.id), getFinanceSummary(), listDonations(50), listExpenses(50)]);
  return <MemberDashboard finance={{ summary, donations, expenses }} member={{ name: member.name, roll: member.roll, department: member.department, semester: member.semester, shift: member.shift, group: member.group, whatsapp: member.whatsapp, email: member.email, createdAt: member.createdAt }} comments={comments} />;
}
export default function MemberPage() { return <Suspense fallback={<MemberLoading />}><MemberContent /></Suspense>; }
