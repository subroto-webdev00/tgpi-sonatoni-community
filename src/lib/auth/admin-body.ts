import { readJsonBody } from "@/lib/auth/input-validation";
export async function readAdminJson(request: Request): Promise<Record<string, unknown>> {
  const body = await readJsonBody(request, 32_768);
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("invalid_json");
  return body as Record<string, unknown>;
}
