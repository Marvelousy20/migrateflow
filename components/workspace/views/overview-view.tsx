"use client";

import Link from "next/link";
import { EmptyState } from "@/components/workspace/empty-state";
import { PageHeader } from "@/components/workspace/page-header";
import { ButtonLink } from "@/components/ui/button";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { systemCategories } from "@/lib/catalog";

function labelFor(value: string) {
  return systemCategories.find((item) => item.value === value)?.label ?? value;
}

export default function WorkspaceOverviewPage() {
  const { projects, integrations } = useWorkspace();

  return (
    <>
      <PageHeader
        kicker="Workspace"
        title="Overview"
        copy="Plan an AI-assisted migration, prepare a selected export, review mappings and validate records before any destination transfer."
        action={<ButtonLink href="/workspace/projects/new">New migration</ButtonLink>}
      />
      {projects.length === 0 ? (
        <EmptyState
          title="No migration projects yet"
          copy="Create a project to record the source, destination and records you need to carry over. Uploaded record contents stay in this session."
          href="/workspace/projects/new"
          action="Start a migration"
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <section className="rounded-[14px] border border-line bg-white p-5">
            <p className="text-sm text-steel">Projects on this device</p>
            <p className="mt-2 text-3xl font-semibold tabular">{projects.length}</p>
          </section>
          <section className="rounded-[14px] border border-line bg-white p-5">
            <p className="text-sm text-steel">Integration drafts</p>
            <p className="mt-2 text-3xl font-semibold tabular">{integrations.length}</p>
          </section>
          <section className="rounded-[14px] border border-line bg-white p-5">
            <p className="text-sm text-steel">Destination transfer</p>
            <p className="mt-2 text-lg font-semibold">Not started</p>
            <p className="mt-1 text-sm text-steel">Preparation and validation are separate from a completed destination migration.</p>
          </section>
          <section className="rounded-[14px] border border-line bg-white p-5 lg:col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl">Recent projects</h2>
              <Link href="/workspace/projects" className="text-sm font-medium text-cobalt">
                View all
              </Link>
            </div>
            <ul className="mt-4 divide-y divide-line">
              {projects.slice(0, 5).map((project) => (
                <li key={project.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <Link href={`/workspace/projects/${project.id}`} className="font-medium hover:text-cobalt">
                    {project.name}
                  </Link>
                  <p className="text-sm text-steel">
                    {labelFor(project.sourceCategory)} → {labelFor(project.destinationCategory)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </>
  );
}
