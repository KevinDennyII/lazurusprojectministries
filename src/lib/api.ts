import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Gibson: bound request bodies — reject oversized payloads early */
const MAX_JSON_BYTES = 16_384;

export function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Parse and size-limit JSON request bodies.
 * Validates Content-Type before reading (defense in depth).
 */
export async function readJsonBody(
  request: NextRequest,
): Promise<{ ok: true; data: unknown } | { ok: false; response: NextResponse }> {
  const contentType = request.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    return {
      ok: false,
      response: jsonError("Content-Type must be application/json", 415),
    };
  }

  const raw = await request.text();

  if (raw.length === 0) {
    return { ok: false, response: jsonError("Request body is required", 400) };
  }

  if (raw.length > MAX_JSON_BYTES) {
    return { ok: false, response: jsonError("Request body too large", 413) };
  }

  try {
    return { ok: true, data: JSON.parse(raw) as unknown };
  } catch {
    return { ok: false, response: jsonError("Invalid JSON", 400) };
  }
}
