import { getSql } from "./index";

export type CommitteeMember = {
  id: number;
  name: string;
  designation: string;
  mobile: string;
  imageUrl: string;
  /** Not stored yet — shown as a labelled placeholder on the public site. */
  department?: string;
  semester?: string;
  displayOrder: number;
  published: boolean;
};

export type CommitteeInput = Omit<CommitteeMember, "id">;

function map(row: Record<string, unknown>): CommitteeMember {
  return {
    id: Number(row.id),
    name: String(row.name),
    designation: String(row.designation),
    mobile: String(row.mobile ?? ""),
    imageUrl: String(row.image_url ?? ""),
    displayOrder: Number(row.display_order ?? 0),
    published: Boolean(row.published),
  };
}

/** Published members in display order, for the public website. */
export async function listCommitteeMembers(): Promise<CommitteeMember[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, name, designation, mobile, image_url, display_order, published
      FROM committee_members
      WHERE published = true
      ORDER BY display_order ASC, id ASC
    `;
    return rows.map(map);
  } catch (error) {
    console.error("listCommitteeMembers failed", error);
    return [];
  }
}

/** Every member, published or not. Admin only. */
export async function listAllCommitteeMembers(): Promise<CommitteeMember[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, designation, mobile, image_url, display_order, published
    FROM committee_members
    ORDER BY display_order ASC, id ASC
  `;
  return rows.map(map);
}

export async function createCommitteeMember(
  input: CommitteeInput,
): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO committee_members (name, designation, mobile, image_url, display_order, published)
    VALUES (${input.name}, ${input.designation}, ${input.mobile}, ${input.imageUrl},
            ${input.displayOrder}, ${input.published})
    RETURNING id
  `;
  return Number(rows[0]?.id ?? 0);
}

export async function updateCommitteeMember(
  id: number,
  input: CommitteeInput,
): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE committee_members
    SET name = ${input.name}, designation = ${input.designation},
        mobile = ${input.mobile}, image_url = ${input.imageUrl},
        display_order = ${input.displayOrder}, published = ${input.published}
    WHERE id = ${id}
  `;
}

export async function deleteCommitteeMember(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM committee_members WHERE id = ${id}`;
}

export async function countCommitteeMembers(): Promise<number> {
  const sql = getSql();
  const rows = await sql`SELECT count(*)::int AS total FROM committee_members`;
  return Number(rows[0]?.total ?? 0);
}
