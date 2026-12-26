import { aiMappingConfigured, generateMappingSuggestions } from "@/lib/ai/mapping";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";

const MAX_HEADERS = 80;
const MAX_ROWS = 8;
const MAX_CELL = 120;

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.map((item) => String(item ?? "")) : [];
}

export async function POST(request: Request) {
  const limited = rateLimit(`mapping:${clientIp(request)}`, 12, 10 * 60 * 1000);
  if (!limited.ok) {
    return Response.json(
      { error: "Too many mapping requests were sent. Please try again later." },
      { status: 429 },
    );
  }

  if (!aiMappingConfigured()) {
    return Response.json(
      {
        error:
          "AI mapping is not configured on this deployment. You can still map fields manually and run validation.",
      },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return Response.json({ error: "The mapping request could not be read." }, { status: 400 });
  }

  const headers = asStringArray(body.headers).map((header) => header.trim()).filter(Boolean);
  const targetFields = Array.isArray(body.targetFields)
    ? body.targetFields
        .map((field) => {
          if (!field || typeof field !== "object") return null;
          const item = field as { name?: unknown; required?: unknown };
          const name = String(item.name ?? "").trim();
          return name ? { name, required: Boolean(item.required) } : null;
        })
        .filter((field): field is { name: string; required: boolean } => Boolean(field))
    : [];
  const sampleRows = Array.isArray(body.sampleRows)
    ? body.sampleRows.slice(0, MAX_ROWS).map((row) =>
        asStringArray(row)
          .slice(0, MAX_HEADERS)
          .map((cell) => cell.slice(0, MAX_CELL)),
      )
    : [];

  if (headers.length === 0 || headers.length > MAX_HEADERS || targetFields.length === 0) {
    return Response.json(
      { error: "Provide source headers and destination fields before requesting AI mapping." },
      { status: 400 },
    );
  }

  try {
    const result = await generateMappingSuggestions({
      headers,
      sampleRows,
      targetFields,
      sourceCategory: typeof body.sourceCategory === "string" ? body.sourceCategory : undefined,
      destinationCategory:
        typeof body.destinationCategory === "string" ? body.destinationCategory : undefined,
    });
    return Response.json(result);
  } catch {
    return Response.json(
      { error: "AI mapping could not be completed. Review the fields manually or try again." },
      { status: 502 },
    );
  }
}
