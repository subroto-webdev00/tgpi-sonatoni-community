import { isHttpUrl } from "@/lib/auth/require-admin";

/** Up to 10 proof image URLs from an array field. */
export function readProofs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => item !== "" && isHttpUrl(item))
    .slice(0, 10);
}

export function readMediaKind(value: unknown): "image" | "video" | null {
  return value === "image" || value === "video" ? value : null;
}
