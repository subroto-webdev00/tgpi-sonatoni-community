import { getSql } from "./index";

export type MemberComment = {
  id: number;
  name: string;
  message: string;
  createdAt: string;
};

/** Insert one comment from a registered member. Returns the new id. */
export async function insertComment(
  registrationId: number,
  name: string,
  message: string,
): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO member_comments (registration_id, name, message)
    VALUES (${registrationId}, ${name}, ${message})
    RETURNING id
  `;
  return Number(rows[0]?.id ?? 0);
}

/** Newest comments first. Empty list when the database is not set up yet. */
export async function listComments(limit = 12): Promise<MemberComment[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, name, message, created_at
      FROM member_comments
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;
    return rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name),
      message: String(row.message),
      createdAt: new Date(row.created_at as string).toISOString(),
    }));
  } catch (error) {
    console.error("listComments failed", error);
    return [];
  }
}

/** Comments written by one member, newest first. */
export async function listCommentsByMember(
  registrationId: number,
  limit = 20,
): Promise<MemberComment[]> {
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, name, message, created_at
      FROM member_comments
      WHERE registration_id = ${registrationId}
      ORDER BY created_at DESC
      LIMIT ${limit}
    `;
    return rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name),
      message: String(row.message),
      createdAt: new Date(row.created_at as string).toISOString(),
    }));
  } catch (error) {
    console.error("listCommentsByMember failed", error);
    return [];
  }
}
