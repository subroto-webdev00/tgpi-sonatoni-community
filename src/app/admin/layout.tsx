import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/require-admin";
import AdminShell from "@/components/admin/AdminShell";
export const metadata: Metadata = { title: { default: "অ্যাডমিন প্যানেল | TGPI Sanatani Community", template: "%s | অ্যাডমিন প্যানেল" }, robots: { index: false, follow: false } };

// Admin pages must wait for the session check and redirect before they render.
export const instant = false;
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = (await headers()).get("x-admin-pathname");
  if (pathname !== "/admin/login") {
    let session = null;
    try { session = await getAdminSession(); } catch { session = null; }
    if (!session || session.role !== "super_admin") redirect("/admin/login");
  }
  return <AdminShell>{children}</AdminShell>;
}
