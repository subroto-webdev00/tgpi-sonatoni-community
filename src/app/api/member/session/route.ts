import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { MEMBER_COOKIE, verifyMemberToken } from "@/lib/auth/session";
import { getRegistrationById } from "@/lib/db/registrations";
export async function GET() {
  const store = await cookies();
  const token = store.get(MEMBER_COOKIE)?.value;
  if (!token) return NextResponse.json({ registered: false }, { headers: { "Cache-Control": "no-store" } });
  try {
    const member = await verifyMemberToken(token);
    if (!member) return NextResponse.json({ registered: false }, { headers: { "Cache-Control": "no-store" } });
    const registration = await getRegistrationById(member.id);
    return NextResponse.json(registration && registration.sessionVersion === member.version ? { registered: true, name: registration.name } : { registered: false }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ registered: false }, { headers: { "Cache-Control": "no-store" } });
  }
}
