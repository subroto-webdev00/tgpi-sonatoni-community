import type { Metadata } from "next";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

export const metadata: Metadata = { title: "সরস্বতী পূজা ও ইভেন্ট" };

export default function Page() {
  return <ModuleWorkspace moduleKey="events" />;
}
