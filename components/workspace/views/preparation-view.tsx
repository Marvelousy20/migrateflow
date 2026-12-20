"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/workspace/empty-state";
import { PageHeader } from "@/components/workspace/page-header";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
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
  const { projects, datasets, loadCsv, setMapping, runValidation, mappings } = useWorkspace();
  const [projectId, setProjectId] = useState(searchParams.get("project") ?? "");
  const [templateId, setTemplateId] = useState<TargetTemplateId | "custom">("crm");
  const [customSchema, setCustomSchema] = useState("email, first_name, last_name, company");
  const [mapping, setLocalMapping] = useState<FieldMapping[]>([]);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("");
  const selectedProjectId = projectId || projects[0]?.id || "";

  const dataset = selectedProjectId ? datasets[selectedProjectId] : undefined;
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
    await loadCsv(selectedProjectId, file);
    setLocalMapping([]);
    setStatus("CSV parsed locally. Review headers and map fields before validation.");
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
    setStatus("Mapping saved for this session. Source values are preserved.");
    return next;
  }

  function updateTarget(source: string, target: string) {
    setLocalMapping(() => {
      const base = currentMapping();
      return base.map((item) => (item.source === source ? { ...item, target } : item));
    });
  }

  function validateNow() {
    const next = applyMapping();
    const result = runValidation(selectedProjectId, next, targetFields);
    setStatus(
      result
        ? "Local validation completed. Review accepted, rejected and unmapped counts."
        : "Load a CSV and save a mapping first.",
    );
  }

  function exportMapped() {
    const next = applyMapping();
    const result = runValidation(selectedProjectId, next, targetFields);
    if (!result) {
      setStatus("Map fields and run validation before exporting.");
      return;
    }
    downloadTextFile("migrateflow-mapped.csv", toCsv(result.mappedHeaders, result.mappedRows), "text/csv");
    setStatus("Mapped CSV downloaded. Formula-like values were prefixed for spreadsheet safety.");
  }

  const visibleMapping = currentMapping();

  return (
    <>
      <PageHeader
        kicker="Data preparation"
        title="Map and prepare a selected export"
        copy="CSV files are parsed in this browser. Source values are preserved unless you explicitly change them."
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
              onChange={(event) => setTemplateId(event.target.value as TargetTemplateId | "custom")}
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
              <div className="mt-5 overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-paper text-steel">
                    <tr>
                      <th className="px-3 py-2 font-medium">Source field</th>
                      <th className="px-3 py-2 font-medium">Destination field</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataset.headers.map((header) => (
                      <tr key={header} className="border-t border-line">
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button type="button" onClick={applyMapping}>
                  Save mapping
                </Button>
                <Button type="button" variant="secondary" onClick={validateNow}>
                  Run local validation
                </Button>
                <Button type="button" variant="secondary" onClick={exportMapped}>
                  Export mapped CSV
                </Button>
              </div>
            </>
          )}
          {status ? <p className="mt-4 text-sm text-steel">{status}</p> : null}
        </section>
      </div>
    </>
  );
}
