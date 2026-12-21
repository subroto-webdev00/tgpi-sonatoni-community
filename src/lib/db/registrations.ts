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

export type RegistrationOptions = {
  volunteer?: boolean;
  status?: "pending" | "approved" | "rejected";
};

/** Insert one join/volunteer registration. Returns the new row id. */
export async function insertRegistration(
  data: NewRegistration,
  options: RegistrationOptions = {},
): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO registrations
      (name, roll, department, semester, shift, "group", whatsapp, email, password_hash, volunteer, status)
    VALUES (
      ${data.name}, ${data.roll}, ${data.department}, ${data.semester},
      ${data.shift}, ${data.group}, ${data.whatsapp}, ${data.email}, ${data.passwordHash},
      ${options.volunteer ?? false}, ${options.status ?? "approved"}
    )
    RETURNING id
  `;
  return Number(rows[0]?.id ?? 0);
}

/** Existing row with the same roll or WhatsApp number, for duplicate checks. */
export async function findDuplicateRegistration(
  roll: string,
  whatsapp: string,
  email = "",
): Promise<boolean> {
  const sql = getSql();
  const rows = await sql`
    SELECT 1 FROM registrations
    WHERE (${roll} <> '' AND lower(roll) = lower(${roll}))
      OR regexp_replace(whatsapp, '\D', '', 'g') = regexp_replace(${whatsapp}, '\D', '', 'g')
      OR (${email} <> '' AND lower(email) = lower(${email}))
    LIMIT 1
  `;
  return rows.length > 0;
}

/** One registration row, or null when it does not exist. */
export async function getRegistrationById(id: number) {
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, name, roll, department, semester, shift, "group", whatsapp, email, created_at
      FROM registrations
      WHERE id = ${id}
      LIMIT 1
    `;
    const row = rows[0];
    if (!row) return null;
    return {
      id: Number(row.id),
      name: String(row.name),
      roll: String(row.roll),
      department: String(row.department),
      semester: String(row.semester),
      shift: String(row.shift),
      group: String(row.group),
      whatsapp: String(row.whatsapp),
      email: String(row.email ?? ""),
      createdAt: new Date(row.created_at as string).toISOString(),
    };
  } catch (error) {
    console.error("getRegistrationById failed", error);
    return null;
  }
}

/** Find a member by Gmail for login; includes the stored password hash. */
export async function findMemberForLogin(email: string) {
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, name, roll, password_hash
      FROM registrations
      WHERE email <> '' AND lower(email) = lower(${email})
      LIMIT 1
    `;
    const row = rows[0];
    if (!row) return null;
    return {
      id: Number(row.id),
      name: String(row.name),
      roll: String(row.roll),
      passwordHash: String(row.password_hash ?? ""),
    };
  } catch (error) {
    console.error("findMemberForLogin failed", error);
    return null;
  }
}

/** Count of stored registrations. */
export async function countRegistrations(): Promise<number> {
  const sql = getSql();
  const rows = await sql`SELECT count(*)::int AS total FROM registrations`;
  return Number(rows[0]?.total ?? 0);
}
