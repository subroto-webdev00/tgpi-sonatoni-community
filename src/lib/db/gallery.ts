import { getSql } from "./index";

export type GalleryMedia = {
  id: number;
  title: string;
  description: string;
  kind: "image" | "video";
  url: string;
  category: string;
  displayOrder: number;
  published: boolean;
};

export type GalleryInput = Omit<GalleryMedia, "id">;

function map(row: Record<string, unknown>): GalleryMedia {
  return {
    id: Number(row.id),
    title: String(row.title),
    description: String(row.description ?? ""),
    kind: row.kind === "video" ? "video" : "image",
    url: String(row.url),
    category: String(row.category ?? ""),
    displayOrder: Number(row.display_order ?? 0),
    published: Boolean(row.published),
  };
}

/** Published media in display order, for the public gallery. */
export async function listGalleryMedia(): Promise<GalleryMedia[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, title, description, kind, url, category, display_order, published
      FROM gallery_media
      WHERE published = true
      ORDER BY display_order ASC, id ASC
    `;
    return rows.map(map);
  } catch (error) {
    console.error("listGalleryMedia failed", error);
    return [];
  }
}

export async function listAllGalleryMedia(): Promise<GalleryMedia[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, title, description, kind, url, category, display_order, published
    FROM gallery_media
    ORDER BY display_order ASC, id ASC
  `;
  return rows.map(map);
}

export async function createGalleryMedia(input: GalleryInput): Promise<number> {
  const sql = getSql();
  const rows = await sql`
    INSERT INTO gallery_media (title, description, kind, url, category, display_order, published)
    VALUES (${input.title}, ${input.description}, ${input.kind}, ${input.url},
            ${input.category}, ${input.displayOrder}, ${input.published})
    RETURNING id
  `;
  return Number(rows[0]?.id ?? 0);
}

export async function updateGalleryMedia(
  id: number,
  input: GalleryInput,
): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE gallery_media
    SET title = ${input.title}, description = ${input.description},
        kind = ${input.kind}, url = ${input.url}, category = ${input.category},
        display_order = ${input.displayOrder}, published = ${input.published}
    WHERE id = ${id}
  `;
}

export async function deleteGalleryMedia(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM gallery_media WHERE id = ${id}`;
}

export async function countGalleryMedia(): Promise<{ images: number; videos: number }> {
  const sql = getSql();
  const rows = await sql`
    SELECT
      count(*) FILTER (WHERE kind = 'image')::int AS images,
      count(*) FILTER (WHERE kind = 'video')::int AS videos
    FROM gallery_media
  `;
  return {
    images: Number(rows[0]?.images ?? 0),
    videos: Number(rows[0]?.videos ?? 0),
  };
}
