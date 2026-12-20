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

export default function ProjectsPage() {
  const { projects } = useWorkspace();

  return (
    <>
      <PageHeader
        kicker="Migration projects"
        title="Projects"
        copy="Project names and categories are saved in this browser. Record contents are kept only for the current session."
        action={<ButtonLink href="/workspace/projects/new">New migration</ButtonLink>}
      />
      {projects.length === 0 ? (
        <EmptyState
          title="Create the first migration project"
          copy="Name the move, choose source and destination categories, and select the records that need to travel."
          href="/workspace/projects/new"
          action="New migration"
        />
      ) : (
        <div className="overflow-x-auto rounded-[14px] border border-line bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-paper text-steel">
              <tr>
                <th className="px-4 py-3 font-medium">Project</th>
                <th className="px-4 py-3 font-medium">Source</th>
                <th className="px-4 py-3 font-medium">Destination</th>
                <th className="px-4 py-3 font-medium">Records</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-t border-line">
                  <td className="px-4 py-3">
                    <Link href={`/workspace/projects/${project.id}`} className="font-medium hover:text-cobalt">
                      {project.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{labelFor(project.sourceCategory)}</td>
                  <td className="px-4 py-3">{labelFor(project.destinationCategory)}</td>
                  <td className="px-4 py-3 text-steel">{project.recordTypes.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
