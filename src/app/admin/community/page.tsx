import type { Metadata } from "next";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

export const metadata: Metadata = { title: "কমিউনিটি তথ্য" };

export default function Page() {
  return <ModuleWorkspace moduleKey="community" />;
}
