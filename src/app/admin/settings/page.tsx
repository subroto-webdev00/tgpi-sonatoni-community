import type { Metadata } from "next";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

export const metadata: Metadata = { title: "ওয়েবসাইট সেটিংস" };

export default function Page() {
  return <ModuleWorkspace moduleKey="settings" />;
}
