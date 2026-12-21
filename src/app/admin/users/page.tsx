import type { Metadata } from "next";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

export const metadata: Metadata = { title: "অ্যাডমিন ব্যবহারকারী" };

export default function Page() {
  return <ModuleWorkspace moduleKey="users" />;
}
