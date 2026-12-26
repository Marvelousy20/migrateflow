"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/workspace/empty-state";
import { PageHeader } from "@/components/workspace/page-header";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import type { MappingSuggestionResult } from "@/lib/ai/mapping-types";
import { targetTemplates, type TargetTemplateId } from "@/lib/catalog";
import { downloadTextFile, toCsv } from "@/lib/csv/export";
import type { FieldMapping, TargetField } from "@/lib/csv/validate";

export default function PreparationPage() {
  return (
    <Suspense fallback={<p className="text-steel">Loading preparation…</p>}>
      <PreparationView />
    </Suspense>
  );
}

function PreparationView() {
  const searchParams = useSearchParams();
  const {
    projects,
    datasets,
    loadCsv,
    setMapping,
    setSuggestions,
    approveMapping,
    runValidation,
    mappings,
    suggestions,
    approvedMappings,
  } = useWorkspace();
  const [projectId, setProjectId] = useState(searchParams.get("project") ?? "");
  const [templateId, setTemplateId] = useState<TargetTemplateId | "custom">("crm");
  const [customSchema, setCustomSchema] = useState("email, first_name, last_name, company");
  const [mapping, setLocalMapping] = useState<FieldMapping[]>([]);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("");
  const [aiError, setAiError] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const selectedProjectId = projectId || projects[0]?.id || "";
  const selectedProject = projects.find((project) => project.id === selectedProjectId);

  const dataset = selectedProjectId ? datasets[selectedProjectId] : undefined;
  const suggestion = selectedProjectId ? suggestions[selectedProjectId] : undefined;
  const approved = selectedProjectId ? Boolean(approvedMappings[selectedProjectId]) : false;
  const targetFields: TargetField[] = useMemo(() => {
    if (templateId === "custom") {
      return customSchema
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean)
        .map((name) => ({ name, required: false }));
    }
    return targetTemplates[templateId].fields.map((field) => ({ ...field }));
  }, [customSchema, templateId]);

  if (projects.length === 0) {
    return (
      <EmptyState
        title="Create a project before preparing data"
        copy="Data preparation belongs to a migration project so source fields can be mapped to a destination schema."
        href="/workspace/projects/new"
        action="Start a migration"
      />
    );
  }

  async function onFile(file: File | undefined) {
    if (!file || !selectedProjectId) return;
    if (!file.name.toLowerCase().endsWith(".csv") && file.type !== "text/csv") {
      setFileError("Choose a CSV export.");
      return;
    }
    setFileError("");
    setAiError("");
    await loadCsv(selectedProjectId, file);
    setLocalMapping([]);
    setStatus("CSV parsed in this browser. Request AI mapping or map fields manually, then approve before validation.");
  }

  function currentMapping(): FieldMapping[] {
    if (mapping.length > 0) return mapping;
    if (mappings[selectedProjectId]) return mappings[selectedProjectId];
    return (
      dataset?.headers.map((header) => ({
        source: header,
        target: targetFields.some((field) => field.name === header) ? header : "",
      })) ?? []
    );
  }

  function applyMapping() {
    if (!dataset || !selectedProjectId) return currentMapping();
    const next = currentMapping();
    setLocalMapping(next);
    setMapping(selectedProjectId, next, targetFields);
    setStatus("Mapping saved for review. Approve it before validation and export.");
    return next;
  }

  function updateTarget(source: string, target: string) {
    setLocalMapping(() => {
      const base = currentMapping();
      return base.map((item) => (item.source === source ? { ...item, target } : item));
    });
  }

  async function requestAiMapping() {
    if (!dataset || !selectedProjectId) return;
    setAiLoading(true);
    setAiError("");
    setStatus("");
    try {
      const response = await fetch("/api/mapping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          headers: dataset.headers,
          sampleRows: dataset.rows.slice(0, 8),
          targetFields,
          sourceCategory: selectedProject?.sourceCategory,
          destinationCategory: selectedProject?.destinationCategory,
        }),
      });
      const payload = (await response.json().catch(() => null)) as
        | (MappingSuggestionResult & { error?: string })
        | null;
      if (!response.ok || !payload?.mappings) {
        setAiError(payload?.error || "AI mapping could not be completed. Map the fields manually.");
        return;
      }
      setSuggestions(selectedProjectId, payload);
      const next = dataset.headers.map((header) => ({
        source: header,
        target: payload.mappings.find((item) => item.source === header)?.target ?? "",
      }));
      setLocalMapping(next);
      setMapping(selectedProjectId, next, targetFields);
      setStatus("AI mapping suggestions are ready for review. Edit any field, then approve the mapping.");
    } catch {
      setAiError("AI mapping could not be completed. Map the fields manually.");
    } finally {
      setAiLoading(false);
    }
  }

  function approveCurrentMapping() {
    if (!dataset || !selectedProjectId) return;
    const next = currentMapping();
    setLocalMapping(next);
    approveMapping(selectedProjectId, next, targetFields);
    setStatus("Mapping approved for this session. Run validation before exporting prepared records.");
  }

  function validateNow() {
    if (!approved) {
      setStatus("Approve the mapping before running validation.");
      return;
    }
    const next = currentMapping();
    const result = runValidation(selectedProjectId, next, targetFields);
    setStatus(
      result
        ? "Deterministic validation completed. Review accepted, rejected and unmapped counts. This is not a completed destination migration."
        : "Load a CSV and approve a mapping first.",
    );
  }

  function exportMapped() {
    if (!approved) {
      setStatus("Approve the mapping before exporting prepared records.");
      return;
    }
    const next = currentMapping();
    const result = runValidation(selectedProjectId, next, targetFields);
    if (!result) {
      setStatus("Approve a mapping and run validation before exporting.");
      return;
    }
    downloadTextFile("gberaflow-mapped.csv", toCsv(result.mappedHeaders, result.mappedRows), "text/csv");
    setStatus("Mapped CSV downloaded for preparation. This export is not a completed software migration.");
  }

  const visibleMapping = currentMapping();

  return (
    <>
      <PageHeader
        kicker="Data preparation"
        title="Analyse, map and prepare a selected export"
        copy="CSV files are parsed in this browser. AI can recommend mappings from headers and a small sample of rows. You review and approve every mapping before validation."
      />
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <section className="space-y-4 rounded-[14px] border border-line bg-white p-5">
          <Field label="Project" htmlFor="project">
            <Select id="project" value={selectedProjectId} onChange={(event) => setProjectId(event.target.value)}>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="CSV export" htmlFor="csv" error={fileError}>
            <Input
              id="csv"
              type="file"
              accept=".csv,text/csv"
              onChange={(event) => onFile(event.target.files?.[0])}
            />
          </Field>
          <Field label="Destination schema" htmlFor="template">
            <Select
              id="template"
              value={templateId}
              onChange={(event) => {
                setTemplateId(event.target.value as TargetTemplateId | "custom");
                setLocalMapping([]);
              }}
            >
              {Object.entries(targetTemplates).map(([id, template]) => (
                <option key={id} value={id}>
                  {template.label}
                </option>
              ))}
              <option value="custom">Custom field list</option>
            </Select>
          </Field>
          {templateId === "custom" ? (
            <Field label="Target fields" htmlFor="schema" hint="Comma-separated destination field names.">
              <Textarea
                id="schema"
                value={customSchema}
                onChange={(event) => setCustomSchema(event.target.value)}
              />
            </Field>
          ) : null}
        </section>

        <section className="rounded-[14px] border border-line bg-white p-5">
          {!dataset ? (
            <p className="text-steel">Select a CSV export to see actual headers and row counts.</p>
          ) : (
            <>
              <div className="flex flex-wrap gap-4 text-sm">
                <p>
                  <span className="text-steel">File </span>
                  {dataset.fileName}
                </p>
                <p className="tabular">
                  <span className="text-steel">Rows </span>
                  {dataset.rows.length}
                </p>
                <p className="tabular">
                  <span className="text-steel">Columns </span>
                  {dataset.headers.length}
                </p>
                <p>
                  <span className="text-steel">Approval </span>
                  {approved ? "Approved" : "Awaiting review"}
                </p>
              </div>
              {dataset.malformed.length > 0 ? (
                <div className="mt-4 rounded-[10px] border border-warn/30 bg-[#fff7ed] p-3 text-sm text-warn">
                  {dataset.malformed.length} malformed row
                  {dataset.malformed.length === 1 ? "" : "s"} detected. Review source row references
                  before mapping.
                  <ul className="mt-2 list-disc pl-5">
                    {dataset.malformed.slice(0, 6).map((item) => (
                      <li key={`${item.row}-${item.reason}`}>
                        Row {item.row}: {item.reason}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {suggestion ? (
                <div className="mt-4 rounded-[10px] border border-line bg-paper p-4 text-sm">
                  <p className="font-medium text-ink">AI analysis</p>
                  <p className="mt-2 text-steel">{suggestion.summary}</p>
                  {suggestion.issues.length > 0 ? (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-steel">
                      {suggestion.issues.map((issue) => (
                        <li key={`${issue.field}-${issue.message}`}>
                          {issue.field ? `${issue.field}: ` : ""}
                          {issue.message}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}
              <div className="mt-5 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-paper text-steel">
                    <tr>
                      <th className="px-3 py-2 font-medium">Source field</th>
                      <th className="px-3 py-2 font-medium">Destination field</th>
                      <th className="px-3 py-2 font-medium">AI review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataset.headers.map((header) => {
                      const detail = suggestion?.mappings.find((item) => item.source === header);
                      return (
                        <tr key={header} className="border-t border-line align-top">
                          <td className="mono px-3 py-2">{header}</td>
                          <td className="px-3 py-2">
                            <Select
                              aria-label={`Map ${header}`}
                              value={visibleMapping.find((item) => item.source === header)?.target ?? ""}
                              onChange={(event) => updateTarget(header, event.target.value)}
                            >
                              <option value="">Unmapped</option>
                              {targetFields.map((field) => (
                                <option key={field.name} value={field.name}>
                                  {field.name}
                                  {field.required ? " *" : ""}
                                </option>
                              ))}
                            </Select>
                          </td>
                          <td className="px-3 py-2 text-steel">
                            {detail ? (
                              <>
                                <p className="font-medium text-ink">{detail.confidence} confidence</p>
                                <p className="mt-1">{detail.rationale}</p>
                                <p className="mt-1">{detail.transformation}</p>
                              </>
                            ) : (
                              "Manual mapping"
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button type="button" onClick={requestAiMapping} disabled={aiLoading}>
                  {aiLoading ? "Analysing fields…" : "Request AI mapping"}
                </Button>
                <Button type="button" variant="secondary" onClick={applyMapping}>
                  Save mapping
                </Button>
                <Button type="button" variant="secondary" onClick={approveCurrentMapping}>
                  Approve mapping
                </Button>
                <Button type="button" variant="secondary" onClick={validateNow}>
                  Run validation
                </Button>
                <Button type="button" variant="secondary" onClick={exportMapped}>
                  Export mapped CSV
                </Button>
                <ButtonLink href={`/workspace/validation?project=${selectedProjectId}`} variant="ghost">
                  Open validation
                </ButtonLink>
              </div>
            </>
          )}
          {aiError ? (
            <p className="mt-4 text-sm text-danger" role="alert">
              {aiError}
            </p>
          ) : null}
          {status ? <p className="mt-4 text-sm text-steel">{status}</p> : null}
        </section>
      </div>
    </>
  );
}
