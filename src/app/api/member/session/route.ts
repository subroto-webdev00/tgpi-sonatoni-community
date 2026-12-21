import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { MEMBER_COOKIE, verifyMemberToken } from "@/lib/auth/session";
import { getRegistrationById } from "@/lib/db/registrations";

/**
 * Tells the browser whether this visitor is a registered member.
 * The member cookie is set when a join/volunteer form is saved.
 */
export async function GET() {
  const store = await cookies();
  const token = store.get(MEMBER_COOKIE)?.value;

  if (!token) {
    return NextResponse.json({ registered: false });
  }

  try {
    const member = await verifyMemberToken(token);
    if (!member) return NextResponse.json({ registered: false });
    const registration = await getRegistrationById(member.id);
    if (!registration) return NextResponse.json({ registered: false });
    return NextResponse.json({ registered: true, name: registration.name });
  } catch {
    // A missing ADMIN_SESSION_SECRET must not break the page.
    return NextResponse.json({ registered: false });
  }
}
