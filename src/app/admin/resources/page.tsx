import type { Metadata } from "next";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

export const metadata: Metadata = { title: "শিক্ষামূলক রিসোর্স" };

export default function Page() {
  return <ModuleWorkspace moduleKey="resources" />;
}
