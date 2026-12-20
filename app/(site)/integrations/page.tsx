import { CtaBand } from "@/components/marketing/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Integrations",
  description:
    "Plan ongoing authorized synchronization between commerce, CRM, accounting and warehouse systems.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="kicker">Integrations</p>
            <h1 className="mt-3 text-4xl md:text-5xl">Keep systems aligned after the migration.</h1>
            <p className="mt-5 text-lg leading-8 text-steel">
              Ongoing integration is a separate offering from a one-time move. When an
              approved event occurs, relevant information can be synchronized with other
              systems, subject to available integrations.
            </p>
            <div className="mt-6">
              <ButtonLink href="/workspace/integrations">Draft an integration plan</ButtonLink>
            </div>
          </div>
          <IntegrationDiagram />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <h2 className="text-3xl">The integration layer is a sequence of controls.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Approved events", "Only agreed changes are candidates for synchronization."],
              ["Mapping", "Fields are aligned to the receiving system before an update is prepared."],
              ["Validation", "Records are checked before they are treated as ready to move."],
              ["Synchronization", "Supported routes carry approved updates between systems."],
              ["Monitoring", "Transfer activity is observed so exceptions can be reviewed."],
              ["Exception review", "Failed or incomplete updates stay visible for a person to resolve."],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-[14px] border border-line bg-paper p-5">
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-steel">
            The diagram shows a conceptual relationship between system types. It does not
            represent live connections.
          </p>
        </div>
      </section>
      <CtaBand
        title="Describe the systems you need to keep connected."
        copy="Integration scope, events and frequency are confirmed by enquiry before any live connection is considered."
      />
    </>
  );
}

function IntegrationDiagram() {
  return (
    <div className="relative overflow-hidden rounded-[14px] border border-line bg-white p-5">
      <div className="tech-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <svg viewBox="0 0 420 320" className="relative h-auto w-full" role="img" aria-labelledby="int-title int-desc">
        <title id="int-title">Conceptual integration diagram</title>
        <desc id="int-desc">
          Commerce, CRM, accounting and warehouse systems arranged around a mapping, validation and synchronization layer.
        </desc>
        <rect x="145" y="118" width="130" height="84" rx="14" fill="#101D2D" />
        <text x="210" y="152" textAnchor="middle" fill="#BDEEDB" fontSize="11" fontFamily="ui-monospace, monospace">
          MAP · VALIDATE
        </text>
        <text x="210" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="12">
          Synchronize
        </text>
        {[
          { x: 24, y: 28, label: "Commerce" },
          { x: 276, y: 28, label: "CRM" },
          { x: 24, y: 236, label: "Accounting" },
          { x: 276, y: 236, label: "Warehouse" },
        ].map((node) => (
          <g key={node.label}>
            <rect x={node.x} y={node.y} width="120" height="56" rx="12" fill="#F5F6F2" stroke="#DCE2E7" />
            <text x={node.x + 60} y={node.y + 33} textAnchor="middle" fill="#101D2D" fontSize="13">
              {node.label}
            </text>
          </g>
        ))}
        <path className="flow-path" d="M144 56 H170 V118" stroke="#2549E8" strokeWidth="1.5" fill="none" />
        <path className="flow-path" d="M276 56 H250 V118" stroke="#2549E8" strokeWidth="1.5" fill="none" />
        <path className="flow-path" d="M144 264 H170 V202" stroke="#2549E8" strokeWidth="1.5" fill="none" />
        <path className="flow-path" d="M276 264 H250 V202" stroke="#2549E8" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}
