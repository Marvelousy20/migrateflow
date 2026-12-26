"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/workspace/page-header";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { recordTypes, systemCategories, volumeBands } from "@/lib/catalog";
import { required } from "@/lib/validation";

const steps = ["Project", "Systems", "Records", "Review"];

export default function NewProjectPage() {
  const router = useRouter();
  const { createProject, loadCsv } = useWorkspace();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [sourceCategory, setSourceCategory] = useState("");
  const [destinationCategory, setDestinationCategory] = useState("");
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [estimatedVolume, setEstimatedVolume] = useState("");
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const sourceLabel = useMemo(
    () => systemCategories.find((item) => item.value === sourceCategory)?.label ?? "",
    [sourceCategory],
  );
  const destinationLabel = useMemo(
    () => systemCategories.find((item) => item.value === destinationCategory)?.label ?? "",
    [destinationCategory],
  );

  function toggleRecord(value: string) {
    setSelectedRecords((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  }

  function validateStep() {
    if (step === 0) return required(name, "Project name");
    if (step === 1) {
      return required(sourceCategory, "Source category") ?? required(destinationCategory, "Destination category");
    }
    if (step === 2) {
      if (selectedRecords.length === 0) return "Select at least one record type.";
      return required(estimatedVolume, "Estimated volume");
    }
    return null;
  }

  function next() {
    const message = validateStep();
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep((value) => Math.min(value + 1, steps.length - 1));
  }

  async function save() {
    setSaving(true);
    setError("");
    try {
      const project = createProject({
        name: name.trim(),
        sourceCategory,
        destinationCategory,
        recordTypes: selectedRecords,
        estimatedVolume,
        csvFileName: csvFile?.name,
      });
      if (csvFile) {
        await loadCsv(project.id, csvFile);
      }
      router.push(
        csvFile
          ? `/workspace/preparation?project=${project.id}`
          : `/workspace/projects/${project.id}`,
      );
    } catch {
      setError("The project could not be saved. Try again.");
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader
        kicker="New migration"
        title="Start a migration project"
        copy="Project metadata is saved in this browser. Do not enter passwords, API keys or database credentials."
      />
      <ol className="mb-6 flex flex-wrap gap-2">
        {steps.map((label, index) => (
          <li
            key={label}
            className={`rounded-full px-3 py-1 text-sm ${
              index === step ? "bg-cobalt text-white" : "bg-white text-steel"
            }`}
          >
            {index + 1}. {label}
          </li>
        ))}
      </ol>
      <div className="max-w-2xl rounded-[14px] border border-line bg-white p-6">
        {step === 0 ? (
          <Field label="Project name" htmlFor="name" error={error}>
            <Input id="name" value={name} onChange={(event) => setName(event.target.value)} />
          </Field>
        ) : null}
        {step === 1 ? (
          <div className="space-y-4">
            <Field label="Source category" htmlFor="source" error={error}>
              <Select
                id="source"
                value={sourceCategory}
                onChange={(event) => setSourceCategory(event.target.value)}
              >
                <option value="">Select a source</option>
                {systemCategories.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Destination category" htmlFor="destination">
              <Select
                id="destination"
                value={destinationCategory}
                onChange={(event) => setDestinationCategory(event.target.value)}
              >
                <option value="">Select a destination</option>
                {systemCategories.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        ) : null}
        {step === 2 ? (
          <div className="space-y-4">
            <fieldset>
              <legend className="text-sm font-medium">Record types</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {recordTypes.map((item) => (
                  <label key={item.value} className="flex items-center gap-2 rounded-[10px] border border-line px-3 py-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedRecords.includes(item.value)}
                      onChange={() => toggleRecord(item.value)}
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field label="Estimated volume" htmlFor="volume" error={error}>
              <Select
                id="volume"
                value={estimatedVolume}
                onChange={(event) => setEstimatedVolume(event.target.value)}
              >
                <option value="">Select a volume band</option>
                {volumeBands.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label="Optional CSV export"
              htmlFor="csv"
              hint="The file is read in this browser after the project is saved. Contents stay in memory for this session and can be mapped with AI assistance."
            >
              <Input
                id="csv"
                type="file"
                accept=".csv,text/csv"
                onChange={(event) => setCsvFile(event.target.files?.[0] ?? null)}
              />
            </Field>
          </div>
        ) : null}
        {step === 3 ? (
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-steel">Project</dt>
              <dd className="font-medium">{name}</dd>
            </div>
            <div>
              <dt className="text-steel">Route</dt>
              <dd className="font-medium">
                {sourceLabel} → {destinationLabel}
              </dd>
            </div>
            <div>
              <dt className="text-steel">Records</dt>
              <dd className="font-medium">{selectedRecords.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-steel">Volume</dt>
              <dd className="font-medium">
                {volumeBands.find((item) => item.value === estimatedVolume)?.label}
              </dd>
            </div>
            <div>
              <dt className="text-steel">CSV export</dt>
              <dd className="font-medium">{csvFile?.name ?? "None selected"}</dd>
            </div>
            <p className="text-steel">
              Saving stores non-sensitive project metadata in this browser. If you selected a
              CSV, it is loaded into this session so AI-assisted mapping and validation can
              begin. This prepares records; it does not complete a destination migration.
            </p>
          </dl>
        ) : null}
        {error && step !== 0 && step !== 2 ? (
          <p className="mt-4 text-sm text-danger" role="alert">
            {error}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          {step > 0 ? (
            <Button type="button" variant="secondary" onClick={() => setStep((value) => value - 1)}>
              Back
            </Button>
          ) : null}
          {step < steps.length - 1 ? (
            <Button type="button" onClick={next}>
              Continue
            </Button>
          ) : (
            <Button type="button" onClick={save} disabled={saving}>
              {saving ? "Saving…" : "Save project"}
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
