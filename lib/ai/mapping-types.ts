import { z } from "zod";

export const mappingSuggestionSchema = z.object({
  summary: z.string(),
  mappings: z.array(
    z.object({
      source: z.string(),
      target: z.string(),
      confidence: z.enum(["high", "medium", "low"]),
      rationale: z.string(),
      transformation: z.string(),
    }),
  ),
  issues: z.array(
    z.object({
      field: z.string(),
      severity: z.enum(["warning", "info"]),
      message: z.string(),
    }),
  ),
});

export type MappingSuggestionResult = z.infer<typeof mappingSuggestionSchema>;

export type MappingRequest = {
  headers: string[];
  sampleRows: string[][];
  targetFields: { name: string; required: boolean }[];
  sourceCategory?: string;
  destinationCategory?: string;
};
