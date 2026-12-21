import { getSql } from "./index";

export type PujaOrganizerYear = 2025 | 2026;

export type PujaOrganizer = {
  id: number;
  year: PujaOrganizerYear;
  name: string;
  department: string;
  session: string;
  mobile: string;
  imageUrl: string;
  displayOrder: number;
  published: boolean;
};

export type PujaOrganizerInput = Omit<PujaOrganizer, "id">;

function map(row: Record<string, unknown>): PujaOrganizer {
  const rawYear = Number(row.year);
  return {
    id: Number(row.id),
    year: rawYear === 2025 ? 2025 : 2026,
    name: String(row.name),
    department: String(row.department ?? ""),
    session: String(row.session ?? ""),
    mobile: String(row.mobile ?? ""),
    imageUrl: String(row.image_url ?? ""),
    displayOrder: Number(row.display_order ?? 0),
    published: Boolean(row.published),
  };
}

/** Published organizers for the public website. */
export async function listPublishedPujaOrganizers(): Promise<PujaOrganizer[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, year, name, department, session, mobile, image_url,
             display_order, published
      FROM puja_organizers
      WHERE published = true AND year IN (2025, 2026)
      ORDER BY year ASC, display_order ASC, id ASC
    `;
    return rows.map(map);
  } catch (error) {
    console.error("listPublishedPujaOrganizers failed", error);
    return [];
  }
}

/** Every organizer, published or not. Admin only. */
export async function listAllPujaOrganizers(): Promise<PujaOrganizer[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, year, name, department, session, mobile, image_url,
           display_order, published
    FROM puja_organizers
    ORDER BY year ASC, display_order ASC, id ASC
  `;
  return rows.map(map);
}

export async function createPujaOrganizer(
  input: PujaOrganizerInput,
): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO puja_organizers
      (year, name, department, session, mobile, image_url, display_order, published)
    VALUES
      (${input.year}, ${input.name}, ${input.department}, ${input.session},
       ${input.mobile}, ${input.imageUrl}, ${input.displayOrder}, ${input.published})
    RETURNING id
  `;
  return Number(rows[0]?.id ?? 0);
}

export async function updatePujaOrganizer(
  id: number,
  input: PujaOrganizerInput,
): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE puja_organizers
    SET year = ${input.year}, name = ${input.name},
        department = ${input.department}, session = ${input.session},
        mobile = ${input.mobile}, image_url = ${input.imageUrl},
        display_order = ${input.displayOrder}, published = ${input.published}
    WHERE id = ${id}
  `;
}

export async function deletePujaOrganizer(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM puja_organizers WHERE id = ${id}`;
}
