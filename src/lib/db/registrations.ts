import { getSql } from "./index";

export type NewRegistration = {
  name: string;
  roll: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
  email: string;
  passwordHash: string;
};
export type RegistrationOptions = { volunteer?: boolean; status?: "pending" | "approved" | "rejected" };

export async function insertRegistration(data: NewRegistration, options: RegistrationOptions = {}): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO registrations (name, roll, department, semester, shift, "group", whatsapp, email, password_hash, volunteer, status)
    VALUES (${data.name}, ${data.roll}, ${data.department}, ${data.semester}, ${data.shift}, ${data.group}, ${data.whatsapp}, ${data.email}, ${data.passwordHash}, ${options.volunteer ?? false}, ${options.status ?? "approved"})
    RETURNING id
  `;
  return Number(rows[0]?.id ?? 0);
}

export async function findDuplicateRegistration(roll: string, whatsapp: string, email = ""): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    SELECT 1 FROM registrations
    WHERE (${roll} <> '' AND lower(roll) = lower(${roll}))
      OR (${whatsapp} <> '' AND regexp_replace(whatsapp, '\\D', '', 'g') = regexp_replace(${whatsapp}, '\\D', '', 'g'))
      OR (${email} <> '' AND lower(email) = lower(${email}))
    LIMIT 1
  `;
  return rows.length > 0;
}

export async function getRegistrationById(id: number) {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, roll, department, semester, shift, "group", whatsapp, email, created_at, session_version
    FROM registrations WHERE id = ${id} AND status = 'approved' AND volunteer = false LIMIT 1
  `;
  const row = rows[0];
  if (!row) return null;
  return {
    id: Number(row.id), name: String(row.name), roll: String(row.roll), department: String(row.department),
    semester: String(row.semester), shift: String(row.shift), group: String(row.group), whatsapp: String(row.whatsapp),
    email: String(row.email ?? ""), sessionVersion: Number(row.session_version ?? 0), createdAt: new Date(row.created_at as string).toISOString(),
  };
}

export async function findMemberForLogin(email: string) {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, roll, password_hash, session_version FROM registrations
    WHERE email <> '' AND lower(email) = lower(${email}) AND status = 'approved' AND volunteer = false
    LIMIT 1
  `;
  const row = rows[0];
  if (!row) return null;
  return { id: Number(row.id), name: String(row.name), roll: String(row.roll), passwordHash: String(row.password_hash ?? ""), sessionVersion: Number(row.session_version ?? 0) };
}
export async function findMemberForPasswordReset(email: string, roll: string, whatsapp: string) {
  const sql = getSql();
  const rows = await sql`
    SELECT id FROM registrations
    WHERE email <> '' AND lower(email) = lower(${email})
      AND lower(btrim(roll)) = lower(${roll})
      AND regexp_replace(whatsapp, '\\D', '', 'g') = regexp_replace(${whatsapp}, '\\D', '', 'g')
      AND status = 'approved' AND volunteer = false
    LIMIT 1
  `;
  const row = rows[0];
  return row ? { id: Number(row.id) } : null;
}

export async function updateMemberPassword(id: number, passwordHash: string): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    UPDATE registrations
    SET password_hash = ${passwordHash}, session_version = session_version + 1
    WHERE id = ${id}
    RETURNING id
  `;
  return rows.length > 0;
}

export type MemberProfileUpdate = {
  name: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
  email: string;
};

export async function updateMemberProfile(
  id: number,
  data: MemberProfileUpdate,
): Promise<"ok" | "duplicate" | "missing"> {
  const sql = getSql();
  const dup = await sql`
    SELECT 1 FROM registrations
    WHERE id <> ${id}
      AND (
        (${data.email} <> '' AND lower(email) = lower(${data.email}))
        OR (${data.whatsapp} <> '' AND regexp_replace(whatsapp, '\\D', '', 'g') = regexp_replace(${data.whatsapp}, '\\D', '', 'g'))
      )
    LIMIT 1
  `;
  if (dup.length > 0) return "duplicate";
  try {
    const rows = await sql`
      UPDATE registrations
      SET name = ${data.name}, department = ${data.department}, semester = ${data.semester},
          shift = ${data.shift}, "group" = ${data.group}, whatsapp = ${data.whatsapp}, email = ${data.email}
      WHERE id = ${id}
      RETURNING id
    `;
    return rows.length > 0 ? "ok" : "missing";
  } catch (error) {
    if ((error as { code?: string })?.code === "23505") return "duplicate";
    throw error;
  }
}

export async function countRegistrations(): Promise<number> {
  const sql = getSql();
  const rows = await sql`SELECT count(*)::int AS total FROM registrations`;
  return Number(rows[0]?.total ?? 0);
}
