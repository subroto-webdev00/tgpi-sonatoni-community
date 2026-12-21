/**
 * Simple registration gate for the donation transparency panel.
 *
 * The join form stores the registration in this browser (localStorage).
 * The donation panel shows its figures only when a registration exists.
 * This is a soft gate: it keeps the figures off public view for guests.
 */

export const REGISTRATION_KEY = "tpi-join-registration";
export const REGISTRATION_EVENT = "tpi-registration-change";

export type Registration = {
  name: string;
  roll: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
  email: string;
  at: number;
};

export function getRegistration(): Registration | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(REGISTRATION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Registration;
    return data && typeof data.name === "string" ? data : null;
  } catch {
    return null;
  }
}

export function isRegistered(): boolean {
  return getRegistration() !== null;
}

/**
 * Ask the server whether this visitor holds a member cookie.
 * This recognises members who registered on another device or browser.
 * Never throws: without a database or secret it reports false.
 */
export async function isRegisteredRemote(): Promise<boolean> {
  try {
    const response = await fetch("/api/member/session", { cache: "no-store" });
    if (!response.ok) return false;
    const data = (await response.json()) as { registered?: boolean };
    return data.registered === true;
  } catch {
    return false;
  }
}

export function saveRegistration(values: Omit<Registration, "at">): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      REGISTRATION_KEY,
      JSON.stringify({ ...values, at: Date.now() } satisfies Registration),
    );
    window.dispatchEvent(new Event(REGISTRATION_EVENT));
  } catch {
    /* Storage can be blocked (private mode). The gate then stays closed. */
  }
}

/**
 * Also store the registration in the database (POST /api/registrations).
 * Never throws: without a database the browser copy still works.
 */
export async function saveRegistrationRemote(
  values: Omit<Registration, "at">,
  password = "",
): Promise<"ok" | "duplicate" | "error"> {
  try {
    const response = await fetch("/api/registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, password }),
    });
    if (response.status === 409) return "duplicate";
    return response.ok ? "ok" : "error";
  } catch {
    return "error";
  }
}

export function clearRegistration(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(REGISTRATION_KEY);
    window.dispatchEvent(new Event(REGISTRATION_EVENT));
  } catch {
    /* Ignore. */
  }
}
