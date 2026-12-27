"use client";

import { useCallback, useEffect, useState } from "react";
import ModuleWorkspace from "@/components/admin/ModuleWorkspace";

type CommentRow = {
  id: number;
  name: string;
  roll: string;
  email: string;
  mobile: string;
  message: string;
  createdAt: string;
};

export default function MessagesPage() {
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const response = await fetch("/api/admin/messages", { cache: "no-store" });
      if (!response.ok) throw new Error("failed");
      const data = (await response.json()) as { rows?: CommentRow[] };
      setRows(
        (data.rows ?? []).map((item) => ({
          name: item.name || "—",
          roll: item.roll || "—",
          email: item.email || "—",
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
      moduleKey="messages"
      rows={rows}
      status={status}
      onRetry={() => void load()}
    />
  );
}
