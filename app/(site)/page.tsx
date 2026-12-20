import {
  Boxes,
  Building2,
  Database,
  ShoppingBag,
  Users,
  Workflow,
} from "lucide-react";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq";
import { FlowDiagram } from "@/components/marketing/flow-diagram";
import { MappingPanel } from "@/components/marketing/mapping-panel";
import { ButtonLink } from "@/components/ui/button";

const categories = [
  { label: "CRM", icon: Users },
  { label: "Commerce", icon: ShoppingBag },
  { label: "Accounting", icon: Building2 },
  { label: "ERP", icon: Boxes },
  { label: "Databases", icon: Database },
];

const records = [
  "Customers",
  "Products",
  "Orders",
  "Invoices",
  "Inventory",
  "Suppliers",
  "Relationships",
];

const steps = [
  {
    title: "Choose your source and destination",
    copy: "Tell us which systems you want to move between and the records you need to carry over.",
  },
  {
    title: "Let AI understand your data",
    copy: "AI examines record structures, relationships, inconsistencies and missing information to prepare a migration plan.",
  },
  {
    title: "Prepare for a clean transfer",
    copy: "Review proposed field mappings, duplicate candidates and corrections before approving transformations.",
  },
  {
    title: "Migrate with control",
    copy: "A test migration and validation checks help establish readiness before approved records are transferred through supported integrations.",
  },
  {
    title: "Verify every critical record",
    copy: "Compare source and destination records, investigate exceptions and review a migration completion report.",
  },
];

const faqs = [
  {
    question: "Is MigrateFlow an Excel conversion tool?",
    answer:
      "No. Spreadsheets can be a source, but the product is designed to analyse operational records, map them to a destination system, prepare them for transfer and verify the result.",
  },
  {
    question: "Does changing software require rebuilding years of records?",
    answer:
      "The purpose of MigrateFlow is to carry customers, products, orders, invoices, inventory, suppliers and relationships across with a controlled plan, rather than recreating them by hand.",
  },
  {
    question: "Are migration and ongoing integration the same service?",
    answer:
      "No. Migration moves records from one system to another. Ongoing integration keeps approved information aligned between systems that continue to run together.",
  },
  {
    question: "Can every software pair be migrated today?",
    answer:
      "Supported routes expand over time. Record types and features depend on the systems involved. Example routes describe common needs, not a live connector catalogue.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="tech-grid absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div>
            <p className="kicker">AI-powered migration and integration</p>
            <h1 className="mt-4 max-w-xl text-4xl md:text-5xl lg:text-[3.4rem]">
              Change your software. Keep your business moving.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-steel">
              Move business data between software platforms, automate complex migrations
              and keep your systems connected with AI-powered data intelligence.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/workspace/projects/new">Start a migration</ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary">
                See how it works
              </ButtonLink>
            </div>
          </div>
          <FlowDiagram />
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-page grid grid-cols-2 gap-3 py-5 sm:grid-cols-5">
          {categories.map((item) => (
            <div key={item.label} className="flex items-center gap-2 rounded-[10px] px-2 py-2">
              <item.icon className="h-4 w-4 text-cobalt" aria-hidden="true" />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <article className="rounded-[14px] border border-line bg-white p-6 md:p-8">
            <p className="kicker">One-time migration</p>
            <h2 className="mt-3 text-3xl">Move operational records with a controlled plan.</h2>
            <p className="mt-4 text-steel">
              When a business replaces a CRM, store, accounting system or ERP, years of
              customers, catalogues, invoices and stock history still have to arrive intact
              enough to run the company.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {records.map((record) => (
                <li key={record} className="rounded-[10px] bg-paper px-3 py-2 text-sm">
                  {record}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ButtonLink href="/migrations" variant="secondary">
                Explore migrations
              </ButtonLink>
            </div>
          </article>
          <article className="rounded-[14px] bg-ink p-6 text-white md:p-8">
            <p className="mono text-xs uppercase tracking-[0.12em] text-mint">Ongoing integration</p>
            <h2 className="mt-3 text-3xl">Keep separate systems working from the same facts.</h2>
            <p className="mt-4 text-white/75">
              After a move, commerce, CRM, accounting and warehouse tools often remain in
              use together. Integration is designed around approved events, mapping,
              validation, synchronization and exception review.
            </p>
            <div className="mt-8 grid gap-3">
              {["Approved event", "Mapped record", "Validated update", "Exception review"].map(
                (item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-[10px] border border-white/10 px-3 py-3">
                    <span className="mono text-mint">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </div>
                ),
              )}
            </div>
            <div className="mt-6">
              <ButtonLink href="/integrations" variant="inverse">
                Explore integrations
              </ButtonLink>
            </div>
          </article>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page">
          <p className="kicker">Workflow</p>
          <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">Five steps from source system to verified destination.</h2>
          <ol className="mt-10 grid gap-4 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step.title} className="relative rounded-[14px] border border-line bg-paper p-4">
                <p className="mono text-cobalt">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative section-pad bg-ink text-white">
        <div className="tech-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mono text-xs uppercase tracking-[0.12em] text-mint">Preparation</p>
            <h2 className="mt-3 text-3xl md:text-4xl">AI prepares the mapping. People approve the change.</h2>
            <p className="mt-4 text-white/75">
              Source fields are interpreted against the destination schema. Transformations,
              duplicate candidates and missing relationships stay visible for review before
              any approved transfer.
            </p>
          </div>
          <MappingPanel />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="kicker">Solutions</p>
              <h2 className="mt-3 text-3xl md:text-4xl">Built for teams that cannot afford to lose operating history.</h2>
            </div>
            <ButtonLink href="/solutions" variant="secondary" className="hidden md:inline-flex">
              View solutions
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Growing businesses",
                copy: "Move from spreadsheets or ageing tools into a system that can carry customers, stock and invoices forward.",
              },
              {
                title: "Commerce operators",
                copy: "Plan catalogue, customer and order migrations when a store platform no longer fits the operation.",
              },
              {
                title: "Implementation teams",
                copy: "Give agencies and SaaS onboarding teams a controlled way to prepare customer records for a new platform.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-[14px] border border-line bg-white p-5">
                <Workflow className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <h3 className="mt-4 text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker">Questions</p>
            <h2 className="mt-3 text-3xl">Clear answers before a migration begins.</h2>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
