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

/** Insert one comment from a website visitor (no member account). */
export async function insertPublicComment(input: {
  name: string;
  roll: string;
  email: string;
  mobile: string;
  message: string;
}): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO member_comments (registration_id, name, roll, email, mobile, message)
    VALUES (NULL, ${input.name}, ${input.roll}, ${input.email}, ${input.mobile}, ${input.message})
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
      WHERE approved = true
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

export type AdminComment = {
  id: number;
  name: string;
  roll: string;
  email: string;
  mobile: string;
  message: string;
  approved: boolean;
  createdAt: string;
};

/** Contact details are returned only by the admin messages endpoint. */
export async function listAdminComments(limit = 200): Promise<AdminComment[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql.query(
      "SELECT comments.id, comments.name, COALESCE(NULLIF(comments.roll, ''), registrations.roll, '') AS roll, COALESCE(NULLIF(comments.email, ''), registrations.email, '') AS email, COALESCE(NULLIF(comments.mobile, ''), registrations.whatsapp, '') AS mobile, comments.message, comments.approved, comments.created_at FROM member_comments AS comments LEFT JOIN registrations ON registrations.id = comments.registration_id ORDER BY comments.created_at DESC, comments.id DESC LIMIT $1",
      [limit],
    );
    return rows.map((row) => ({
      id: Number(row.id),
      name: String(row.name ?? ""),
      roll: String(row.roll ?? ""),
      email: String(row.email ?? ""),
      mobile: String(row.mobile ?? ""),
      message: String(row.message ?? ""),
      approved: Boolean(row.approved),
      createdAt: new Date(row.created_at as string).toISOString(),
    }));
  } catch (error) {
    console.error("listAdminComments failed", error);
    return [];
  }
}
/** Approve a comment so it shows on the public website. */
export async function approveComment(id: number): Promise<boolean> {
  try {
    const sql = getSql();
    const rows = await sql`
      UPDATE member_comments SET approved = true WHERE id = ${id} RETURNING id
    `;
    return rows.length > 0;
  } catch (error) {
    console.error("approveComment failed", error);
    return false;
  }
}

/** Delete a comment. */
export async function deleteComment(id: number): Promise<boolean> {
  try {
    const sql = getSql();
    const rows = await sql`
      DELETE FROM member_comments WHERE id = ${id} RETURNING id
    `;
    return rows.length > 0;
  } catch (error) {
    console.error("deleteComment failed", error);
    return false;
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
