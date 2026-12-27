import { getSql } from "./index";

export type VolunteerRow = {
  id: number;
  name: string;
  roll: string;
  department: string;
  semester: string;
  shift: string;
  group: string;
  whatsapp: string;
  email: string;
  status: string;
  volunteer: boolean;
  createdAt: string;
};

export type VolunteerFilters = {
  query?: string;
  department?: string;
  semester?: string;
  group?: string;
};

/** Registrations for the admin area. WhatsApp numbers never reach the public site. */
export async function listVolunteers(
  filters: VolunteerFilters = {},
): Promise<VolunteerRow[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const query = filters.query?.trim() ?? "";
    const department = filters.department?.trim() ?? "";
    const semester = filters.semester?.trim() ?? "";
    const group = filters.group?.trim() ?? "";
    const rows = await sql`
      SELECT id, name, roll, department, semester, shift, "group", whatsapp, email,
             status, volunteer, created_at
      FROM registrations
      WHERE (${query} = '' OR name ILIKE ${"%" + query + "%"} OR roll ILIKE ${"%" + query + "%"})
        AND (${department} = '' OR department = ${department})
        AND (${semester} = '' OR semester = ${semester})
        AND (${group} = '' OR "group" = ${group})
      ORDER BY created_at DESC
      LIMIT 500
    `;
    return rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name),
      roll: String(row.roll),
      department: String(row.department),
      semester: String(row.semester),
      shift: String(row.shift),
      group: String(row.group),
      whatsapp: String(row.whatsapp),
      email: String(row.email ?? ""),
      status: String(row.status ?? "approved"),
      volunteer: Boolean(row.volunteer),
      createdAt: new Date(row.created_at as string).toISOString(),
    }));
  } catch (error) {
    console.error("listVolunteers failed", error);
    return [];
  }
}

export type RecentRegistration = {
  id: number;
  name: string;
  department: string;
  volunteer: boolean;
  createdAt: string;
};

/** Latest registrations only, for the admin dashboard. */
export async function listRecentRegistrations(
  limit = 6,
): Promise<RecentRegistration[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, name, department, volunteer, created_at
      FROM registrations
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;
    return rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name),
      department: String(row.department),
      volunteer: Boolean(row.volunteer),
      createdAt: new Date(row.created_at as string).toISOString(),
    }));
  } catch (error) {
    console.error("listRecentRegistrations failed", error);
    return [];
  }
}

export async function updateVolunteerStatus(
  id: number,
  status: "pending" | "approved" | "rejected",
): Promise<void> {
  const sql = getSql();
  await sql`UPDATE registrations SET status = ${status}, session_version = session_version + 1 WHERE id = ${id}`;
}

export async function deleteVolunteer(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM registrations WHERE id = ${id}`;
}

export async function countRegistrationsByKind(): Promise<{
  total: number;
  volunteers: number;
  pending: number;
}> {
  const sql = getSql();
  const rows = await sql`
    SELECT
      count(*)::int AS total,
      count(*) FILTER (WHERE volunteer = true)::int AS volunteers,
      count(*) FILTER (WHERE status = 'pending')::int AS pending
    FROM registrations
  `;
  return {
    total: Number(rows[0]?.total ?? 0),
    volunteers: Number(rows[0]?.volunteers ?? 0),
    pending: Number(rows[0]?.pending ?? 0),
  };
}
