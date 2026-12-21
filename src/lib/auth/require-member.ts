import { cookies } from "next/headers";
import { MEMBER_COOKIE, verifyMemberToken } from "@/lib/auth/session";
import { getRegistrationById } from "@/lib/db/registrations";

/**
 * Returns the registered member for the current request, or null.
 *
 * Uses the existing signed member cookie and also checks that the
 * registration row still exists in the database.
 */
export async function getMemberRegistration() {
  const store = await cookies();
  const token = store.get(MEMBER_COOKIE)?.value;
  if (!token) return null;

  try {
    const session = await verifyMemberToken(token);
    if (!session) return null;
    return await getRegistrationById(session.id);
  } catch {
    return null;
  }
}
