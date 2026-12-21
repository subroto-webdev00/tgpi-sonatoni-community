import type { Metadata } from "next";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

export const metadata: Metadata = { title: "যোগাযোগ বার্তা" };

export default function Page() {
  return <ModuleWorkspace moduleKey="messages" />;
}
