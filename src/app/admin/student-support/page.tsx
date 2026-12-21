import type { Metadata } from "next";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

export const metadata: Metadata = { title: "শিক্ষার্থী সহায়তা" };

export default function Page() {
  return <ModuleWorkspace moduleKey="student-support" />;
}
