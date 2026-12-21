import type { Metadata } from "next";
import type { ReactNode } from "react";
import AdminShell from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: {
    default: "অ্যাডমিন প্যানেল | TGPI Sanatani Community",
    template: "%s | অ্যাডমিন প্যানেল",
  },
  // Keep the whole admin area out of search engines.
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
