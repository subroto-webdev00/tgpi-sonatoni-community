/**
 * Admin authentication client layer.
 *
 * This file is the ONLY place the login UI talks to the backend.
 * It contains no credentials and no fake logic: it simply calls the
 * (future) login endpoint and maps the HTTP response to a typed result.
 *
 * Planned backend contract (to be implemented in a later task):
 *   POST /api/admin/auth/login
 *   Body:     { "username": string, "password": string }
 *   Success:  200  + Set-Cookie (httpOnly, Secure, SameSite session cookie)
 *   Invalid:  401  (or 400)
 *   Throttle: 429
 *   Other:    5xx
 */

export type AdminCredentials = {
  username: string;
  password: string;
};

export type AdminLoginFailure =
  | "invalid_credentials"
  | "rate_limited"
  | "server_error"
  | "network_error";

export type AdminLoginResult =
  | { ok: true }
  | { ok: false; reason: AdminLoginFailure };

export const ADMIN_LOGIN_ENDPOINT = "/api/admin/auth/login";

/** Where to go after a successful login (the dashboard will be built later). */
export const ADMIN_HOME_PATH = "/admin";

export async function loginAdmin(
  credentials: AdminCredentials,
): Promise<AdminLoginResult> {
  try {
    const response = await fetch(ADMIN_LOGIN_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Session is expected to be an httpOnly cookie set by the server.
      // Nothing is ever written to localStorage / sessionStorage.
      credentials: "same-origin",
      body: JSON.stringify(credentials),
    });

    if (response.ok) return { ok: true };
    if (response.status === 400 || response.status === 401) {
      return { ok: false, reason: "invalid_credentials" };
    }
    if (response.status === 429) return { ok: false, reason: "rate_limited" };
    return { ok: false, reason: "server_error" };
  } catch {
    return { ok: false, reason: "network_error" };
  }
}
