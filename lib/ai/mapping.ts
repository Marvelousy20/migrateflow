import { generateText, Output } from "ai";
import {
  mappingSuggestionSchema,
  type MappingRequest,
  type MappingSuggestionResult,
} from "@/lib/ai/mapping-types";

export type { MappingRequest, MappingSuggestionResult };

function truncate(value: string, max = 80) {
  return value.length > max ? `${value.slice(0, max)}…` : value;
}

export function buildMappingPrompt(input: MappingRequest) {
  const sample = input.sampleRows.slice(0, 6).map((row) =>
    input.headers.map((header, index) => `${header}: ${truncate(row[index] ?? "")}`).join(" | "),
  );
  return [
    "You are assisting a business software migration.",
    "Propose destination field mappings for the source columns.",
    "Use only the provided source headers and destination field names.",
    "Leave target empty when no destination field is a responsible match.",
    "Do not invent records, systems or completed migrations.",
    `Source category: ${input.sourceCategory || "unspecified"}`,
    `Destination category: ${input.destinationCategory || "unspecified"}`,
    `Source headers: ${input.headers.join(", ")}`,
    `Destination fields: ${input.targetFields
      .map((field) => `${field.name}${field.required ? " (required)" : ""}`)
      .join(", ")}`,
    "Sample rows:",
    ...sample,
  ].join("\n");
}

export function sanitizeMappingResult(
  result: MappingSuggestionResult,
  headers: string[],
  targetFields: { name: string }[],
): MappingSuggestionResult {
  const headerSet = new Set(headers);
  const targetSet = new Set(targetFields.map((field) => field.name));
  const usedTargets = new Set<string>();
  const mappings = headers.map((header) => {
    const suggestion = result.mappings.find((item) => item.source === header);
    const target =
      suggestion && targetSet.has(suggestion.target) && !usedTargets.has(suggestion.target)
        ? suggestion.target
        : "";
    if (target) usedTargets.add(target);
    return {
      source: header,
      target,
      confidence: suggestion?.confidence ?? "low",
      rationale: suggestion?.rationale?.trim() || "No confident destination match was returned.",
      transformation: suggestion?.transformation?.trim() || "Preserve source values for review.",
    };
  });

  return {
    summary: result.summary.trim() || "Review the suggested mappings before approval.",
    mappings: mappings.filter((item) => headerSet.has(item.source)),
    issues: result.issues
      .filter((issue) => issue.message.trim())
      .slice(0, 12)
      .map((issue) => ({
        field: issue.field,
        severity: issue.severity,
        message: issue.message.trim(),
      })),
  };
}

async function generateWithGateway(prompt: string) {
  const model = process.env.AI_MAPPING_MODEL || "google/gemini-3.8-flash";
  const { output } = await generateText({
    model,
    output: Output.object({ schema: mappingSuggestionSchema }),
    prompt,
  });
  if (!output) {
    throw new Error("The mapping model did not return a structured result.");
  }
  return output;
}

async function generateWithOpenAI(prompt: string) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured.");
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MAPPING_MODEL || "gpt-4.1-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Return JSON with keys summary, mappings and issues. Each mapping needs source, target, confidence, rationale and transformation.",
        },
        { role: "user", content: prompt },
      ],
    }),
  });
  const payload = (await response.json().catch(() => null)) as
    | { choices?: { message?: { content?: string } }[] }
    | null;
  const content = payload?.choices?.[0]?.message?.content;
  if (!response.ok || !content) {
    throw new Error("The OpenAI mapping request failed.");
  }
  return mappingSuggestionSchema.parse(JSON.parse(content));
}

export function aiMappingConfigured() {
  return Boolean(
    process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN || process.env.OPENAI_API_KEY,
  );
}

export async function generateMappingSuggestions(input: MappingRequest) {
  const prompt = buildMappingPrompt(input);
  const raw =
    process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN
      ? await generateWithGateway(prompt)
      : await generateWithOpenAI(prompt);
  return sanitizeMappingResult(raw, input.headers, input.targetFields);
}
