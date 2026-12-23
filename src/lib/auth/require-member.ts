import { cookies } from "next/headers";
import { MEMBER_COOKIE, verifyMemberToken } from "@/lib/auth/session";
import { getRegistrationById } from "@/lib/db/registrations";
export async function getMemberRegistration() {
  const token = (await cookies()).get(MEMBER_COOKIE)?.value;
  if (!token) return null;
  try {
    const session = await verifyMemberToken(token);
    if (!session) return null;
    const registration = await getRegistrationById(session.id);
    return registration && registration.sessionVersion === session.version ? registration : null;
  } catch { return null; }
}
