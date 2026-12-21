"use client";

import type { AdminField } from "@/config/admin";
import ModuleForm from "./ModuleForm";

const fields: AdminField[] = [
  { name: "title", label: "শিরোনাম", required: true, placeholder: "নোটিশের শিরোনাম", wide: true },
  { name: "body", label: "বিবরণ", type: "textarea", placeholder: "সংক্ষেপে লিখুন…", wide: true },
];

/**
 * Dashboard quick-notice form.
 * TODO: pass `onSave` (your real API / Server Action) to ModuleForm below.
 * Until then it validates and clearly reports that nothing was saved.
 */
export default function QuickNoticeForm() {
  return <ModuleForm idPrefix="notice" fields={fields} submitLabel="সংরক্ষণ করুন" />;
}
