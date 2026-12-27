/** Browser-side display gate only; authentication is always checked by the server. */
export const REGISTRATION_KEY = "tpi-join-registration";
export const REGISTRATION_EVENT = "tpi-registration-change";
export type Registration = { name: string; roll: string; department: string; semester: string; shift: string; group: string; whatsapp: string; email: string; at: number };
export function getRegistration(): Registration | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(REGISTRATION_KEY);
    if (!raw) return null;
    if (raw !== "1") window.localStorage.setItem(REGISTRATION_KEY, "1");
    return { name: "", roll: "", department: "", semester: "", shift: "", group: "", whatsapp: "", email: "", at: 0 };
  } catch { return null; }
}
export function isRegistered(): boolean { return getRegistration() !== null; }
export async function isRegisteredRemote(): Promise<boolean> {
  try { const response = await fetch("/api/member/session", { cache: "no-store" }); if (!response.ok) return false; const data = await response.json() as { registered?: boolean }; return data.registered === true; }
  catch { return false; }
}
export function saveRegistration(_values: Omit<Registration, "at">): void {
  if (typeof window === "undefined") return;
  try { window.localStorage.setItem(REGISTRATION_KEY, "1"); window.dispatchEvent(new Event(REGISTRATION_EVENT)); } catch { /* Storage can be disabled. */ }
}
export async function saveRegistrationRemote(values: Omit<Registration, "at">, password = ""): Promise<{ ok: boolean; code: string }> {
  try {
    const response = await fetch("/api/registrations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, password }) });
    if (response.ok) return { ok: true, code: "ok" };
    let code = `http_${response.status}`;
    try {
      const data = await response.json() as { error?: string };
      if (data?.error) code = data.error;
    } catch { /* ignore parse errors */ }
    return { ok: false, code };
  } catch {
    return { ok: false, code: "network_error" };
  }
}
export function clearRegistration(): void {
  if (typeof window === "undefined") return;
  try { window.localStorage.removeItem(REGISTRATION_KEY); window.dispatchEvent(new Event(REGISTRATION_EVENT)); } catch { /* Ignore. */ }
}
