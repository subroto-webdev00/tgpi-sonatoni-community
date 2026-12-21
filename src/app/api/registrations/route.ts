import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isDbConfigured } from "@/lib/db";
import {
  findDuplicateRegistration,
  insertRegistration,
  type NewRegistration,
} from "@/lib/db/registrations";
import { MEMBER_COOKIE, createMemberToken, memberCookieOptions } from "@/lib/auth/session";
import { hashPassword } from "@/lib/auth/admin-users";

const REQUIRED = [
  "name",
  "department",
  "semester",
  "shift",
  "group",
  "whatsapp",
] as const;

type Parsed = { data: Omit<NewRegistration, "passwordHash">; password: string; volunteer: boolean };

function readBody(input: unknown): Parsed | null {
  if (!input || typeof input !== "object") return null;
  const source = input as Record<string, unknown>;
  const volunteer = source.volunteer === true;
  const data = {} as Omit<NewRegistration, "passwordHash">;

  for (const field of REQUIRED) {
    const value = source[field];
    if (typeof value !== "string" || value.trim() === "") return null;
    data[field] = value.trim().slice(0, 200);
  }

  // A student registration needs a roll; a volunteer may not have one yet.
  const roll = typeof source.roll === "string" ? source.roll.trim().slice(0, 200) : "";
  if (!volunteer && roll === "") return null;
  data.roll = roll;

  if (data.whatsapp.replace(/\D/g, "").length !== 11) return null;

  const emailRaw = typeof source.email === "string" ? source.email.trim().slice(0, 200) : "";
  if (!volunteer && (emailRaw === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw))) return null;
  data.email = emailRaw;

  const password = typeof source.password === "string" ? source.password : "";
  // A member login needs a password; a volunteer may leave it empty.
  if (!volunteer && password.length < 6) return null;
  if (password.length > 200) return null;
  return { data, password, volunteer };
}

export async function POST(request: Request) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "db_not_configured" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = readBody(body);
  if (!parsed) {
    return NextResponse.json(
      { ok: false, error: "invalid_fields" },
      { status: 400 },
    );
  }

  const { data, password, volunteer } = parsed;

  try {
    if (await findDuplicateRegistration(data.roll, data.whatsapp, data.email)) {
      return NextResponse.json(
        { ok: false, error: "duplicate" },
        { status: 409 },
      );
    }

    const id = await insertRegistration(
      {
        ...data,
        passwordHash: password.length >= 6 ? await hashPassword(password) : "",
      },
      {
        volunteer,
        status: volunteer ? "pending" : "approved",
      },
    );
    const response = NextResponse.json({ ok: true, id }, { status: 201 });
    // Sign the new member in, so /member and the comment form work.
    const token = await createMemberToken({
      id,
      name: data.name,
      roll: data.roll || "volunteer",
    });
    response.cookies.set(MEMBER_COOKIE, token, memberCookieOptions);
    revalidatePath("/");
    revalidatePath("/saraswati-puja");
    return response;
  } catch (error) {
    console.error("POST /api/registrations failed", error);
    return NextResponse.json({ ok: false, error: "db_error" }, { status: 500 });
  }
}
