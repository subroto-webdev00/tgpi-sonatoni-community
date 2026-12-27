"use client";

import { useCallback, useEffect, useState } from "react";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

type StudentSupportRow = {
  id: number;
  name: string;
  roll: string;
  mobile: string;
  message: string;
  createdAt: string;
};

export default function StudentSupportPage() {
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const response = await fetch("/api/admin/student-support", { cache: "no-store" });
      if (!response.ok) throw new Error("failed");
      const data = (await response.json()) as { rows?: StudentSupportRow[] };
      setRows(
        (data.rows ?? []).map((item) => ({
          name: item.name || "—",
          roll: item.roll || "—",
          mobile: item.mobile || "—",
          message: item.message,
          submittedAt: new Date(item.createdAt).toLocaleString("bn-BD", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Dhaka",
          }),
        })),
      );
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  return (
    <ModuleWorkspace
      moduleKey="student-support"
      rows={rows}
      status={status}
      onRetry={() => void load()}
    />
  );
}
