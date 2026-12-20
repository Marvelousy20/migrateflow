import { pageMetadata } from "@/lib/metadata";
import { CtaBand } from "@/components/marketing/cta-band";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "See how MigrateFlow is designed to analyse source data, prepare mappings, control transfer and verify destination records.",
  path: "/how-it-works",
});

const steps = [
  {
    title: "Choose your source and destination",
    copy: "Tell us which systems you want to move between and the records you need to carry over. The starting point is the business systems involved, not a generic file conversion.",
  },
  {
    title: "Let AI understand your data",
    copy: "AI examines record structures, relationships, inconsistencies and missing information to prepare a migration plan. Conventional checks still handle validation and integrity.",
  },
  {
    title: "Prepare for a clean transfer",
    copy: "Review proposed field mappings, duplicate candidates and corrections before approving transformations. Uncertain changes stay with the business until they are confirmed.",
  },
  {
    title: "Migrate with control",
    copy: "A test migration and validation checks help establish readiness before approved records are transferred through supported integrations. Scope depends on the route.",
  },
  {
    title: "Verify every critical record",
    copy: "Compare source and destination records, investigate exceptions and review a migration completion report. Local preparation is not the same as destination verification.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <p className="kicker">Product</p>
          <h1 className="mt-3 text-4xl md:text-5xl">A controlled path from one system to the next.</h1>
          <p className="mt-5 text-lg leading-8 text-steel">
            MigrateFlow is designed to analyse source data, map it to destination schemas,
            identify inconsistencies, prepare records, execute approved transfers through
            supported connectors and verify results.
          </p>
        </div>
      </section>
      <section className="pb-16">
        <div className="container-page grid gap-4">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="grid gap-4 rounded-[14px] border border-line bg-white p-6 md:grid-cols-[88px_1fr] md:items-start"
            >
              <p className="mono text-2xl text-cobalt">{String(index + 1).padStart(2, "0")}</p>
              <div>
                <h2 className="text-2xl">{step.title}</h2>
                <p className="mt-3 max-w-3xl text-steel">{step.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
