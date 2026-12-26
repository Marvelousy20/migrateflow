"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/workspace/empty-state";
import { PageHeader } from "@/components/workspace/page-header";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { Button } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/field";
import { downloadTextFile } from "@/lib/csv/export";
import { validationReportCsv } from "@/lib/csv/validate";

export default function ValidationPage() {
  return (
    <Suspense fallback={<p className="text-steel">Loading validation…</p>}>
      <ValidationView />
    </Suspense>
  );
}

function ValidationView() {
  const searchParams = useSearchParams();
  const { projects, datasets, validations, mappings, targets, approvedMappings, runValidation } =
    useWorkspace();
  const [projectId, setProjectId] = useState(searchParams.get("project") ?? "");
  const selectedProjectId = projectId || projects[0]?.id || "";
  const result = selectedProjectId ? validations[selectedProjectId] : undefined;
  const dataset = selectedProjectId ? datasets[selectedProjectId] : undefined;

  if (projects.length === 0) {
    return (
      <EmptyState
        title="No records to review"
        copy="Create a project, load a CSV export, review AI-assisted mappings and approve them before validation."
        href="/workspace/projects/new"
        action="Start a migration"
      />
    );
  }

  return (
    <>
      <PageHeader
        kicker="Validation"
        title="Integrity review"
        copy="Deterministic checks cover required fields, duplicates and formatting in the selected file. They support review. They are not destination verification and they are not a completed migration."
      />
      <div className="mb-4 max-w-sm">
        <Field label="Project" htmlFor="project">
          <Select id="project" value={selectedProjectId} onChange={(event) => setProjectId(event.target.value)}>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      {!dataset ? (
        <EmptyState
          title="Load a CSV for this session"
          copy="Record contents are not stored after the session ends. Select the export again on the preparation page."
          href={`/workspace/preparation?project=${selectedProjectId}`}
          action="Open data preparation"
        />
      ) : (
        <>
          <div className="mb-4">
            <Button
              type="button"
              onClick={() => {
                if (!approvedMappings[selectedProjectId]) return;
                runValidation(selectedProjectId, mappings[selectedProjectId], targets[selectedProjectId]);
              }}
              disabled={!approvedMappings[selectedProjectId]}
            >
              Refresh validation
            </Button>
            {!approvedMappings[selectedProjectId] ? (
              <p className="mt-3 text-sm text-steel">
                Approve the mapping on the preparation page before validation.
              </p>
            ) : null}
          </div>
          {!result ? (
            <p className="text-steel">Approve a mapping and run validation to see accepted, rejected and unmapped counts.</p>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-3">
                <Summary label="Accepted rows" value={result.accepted} />
                <Summary label="Rejected rows" value={result.rejected} />
                <Summary label="Unmapped source fields" value={result.unmapped} />
              </div>
              <section className="mt-6 overflow-x-auto rounded-[14px] border border-line bg-white">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-paper text-steel">
                    <tr>
                      <th className="px-4 py-3 font-medium">Source row</th>
                      <th className="px-4 py-3 font-medium">Field</th>
                      <th className="px-4 py-3 font-medium">Severity</th>
                      <th className="px-4 py-3 font-medium">Issue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.issues.length === 0 ? (
                      <tr>
                        <td className="px-4 py-4 text-steel" colSpan={4}>
                          No local issues were recorded for the current mapping.
                        </td>
                      </tr>
                    ) : (
                      result.issues.map((issue, index) => (
                        <tr key={`${issue.row}-${issue.message}-${index}`} className="border-t border-line">
                          <td className="px-4 py-3 tabular">{issue.row}</td>
                          <td className="mono px-4 py-3">{issue.field ?? "—"}</td>
                          <td className={`px-4 py-3 ${issue.severity === "error" ? "text-danger" : "text-warn"}`}>
                            {issue.severity}
                          </td>
                          <td className="px-4 py-3">{issue.message}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </section>
              <div className="mt-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    downloadTextFile(
                      "gberaflow-validation-report.csv",
                      validationReportCsv(result),
                      "text/csv",
                    )
                  }
                >
                  Download validation report
                </Button>
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}

function Summary({ label, value }: { label: string; value: number }) {
  return (
    <section className="rounded-[14px] border border-line bg-white p-5">
      <p className="text-sm text-steel">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular">{value}</p>
    </section>
  );
}
