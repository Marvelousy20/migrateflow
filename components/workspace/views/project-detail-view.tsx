"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/workspace/page-header";
import { useWorkspace } from "@/components/workspace/workspace-provider";
import { ButtonLink } from "@/components/ui/button";
import { systemCategories, volumeBands } from "@/lib/catalog";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const { projects, datasets } = useWorkspace();
  const project = projects.find((item) => item.id === params.id);

  if (!project) {
    return (
      <div>
        <h1 className="text-3xl">Project not found</h1>
        <p className="mt-3 text-steel">This project is not saved in the current browser.</p>
        <div className="mt-6">
          <ButtonLink href="/workspace/projects">Back to projects</ButtonLink>
        </div>
      </div>
    );
  }

  const dataset = datasets[project.id];
  const source = systemCategories.find((item) => item.value === project.sourceCategory)?.label;
  const destination = systemCategories.find((item) => item.value === project.destinationCategory)?.label;
  const volume = volumeBands.find((item) => item.value === project.estimatedVolume)?.label;

  return (
    <>
      <PageHeader
        kicker="Migration project"
        title={project.name}
        copy={`${source} → ${destination}`}
        action={<ButtonLink href={`/workspace/preparation?project=${project.id}`}>Prepare data</ButtonLink>}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[14px] border border-line bg-white p-5">
          <h2 className="text-xl">Scope</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-steel">Record types</dt>
              <dd>{project.recordTypes.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-steel">Estimated volume</dt>
              <dd>{volume}</dd>
            </div>
            <div>
              <dt className="text-steel">CSV in this session</dt>
              <dd>{dataset ? `${dataset.fileName} · ${dataset.rows.length} rows` : "No file loaded"}</dd>
            </div>
          </dl>
        </section>
        <section className="rounded-[14px] border border-line bg-white p-5">
          <h2 className="text-xl">Next actions</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href={`/workspace/preparation?project=${project.id}`} className="text-cobalt">
                Map source fields to a destination schema
              </Link>
            </li>
            <li>
              <Link href={`/workspace/validation?project=${project.id}`} className="text-cobalt">
                Review local validation
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-cobalt">
                Enquire about executing the supported route
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
