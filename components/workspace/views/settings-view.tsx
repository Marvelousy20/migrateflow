"use client";

import { PageHeader } from "@/components/workspace/page-header";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const { projects, integrations, resetWorkspace } = useWorkspace();

  return (
    <>
      <PageHeader
        kicker="Settings"
        title="Workspace storage"
        copy="Non-sensitive project metadata and integration drafts are saved in this browser so you can return to them. CSV record contents stay in memory for the current session only. AI mapping sends headers and a small sample of rows to the server."
      />
      <section className="max-w-2xl rounded-[14px] border border-line bg-white p-5">
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-steel">Saved projects</dt>
            <dd className="tabular">{projects.length}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-steel">Integration drafts</dt>
            <dd className="tabular">{integrations.length}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-steel">
          Clearing workspace data removes saved metadata from this browser. It does not
          affect files you have already downloaded.
        </p>
        <div className="mt-5">
          <Button type="button" variant="danger" onClick={resetWorkspace}>
            Clear workspace data
          </Button>
        </div>
      </section>
    </>
  );
}
