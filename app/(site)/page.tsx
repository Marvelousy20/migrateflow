import {
  Boxes,
  Building2,
  Database,
  ShoppingBag,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq";
import { FlowDiagram } from "@/components/marketing/flow-diagram";
import { MappingPanel } from "@/components/marketing/mapping-panel";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/config/site";

export const metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website" as const,
  },
};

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

const aiCapabilities = [
  {
    title: "Understand different structures",
    copy: "AI interprets source schemas, naming differences and record layouts so a migration starts from the actual data, not a generic template.",
  },
  {
    title: "Identify relationships",
    copy: "Customers, orders, invoices and related records are examined together so operational context is preserved across systems.",
  },
  {
    title: "Recommend field mappings",
    copy: "Intelligent mapping suggestions connect source fields to the destination schema and remain reviewable before approval.",
  },
  {
    title: "Detect inconsistencies",
    copy: "Duplicates, missing values, formatting differences and incomplete relationships are surfaced for human review.",
  },
];

const steps = [
  {
    title: "Choose your source and destination",
    copy: "Select the business systems you want to migrate between and identify the records you need to transfer.",
  },
  {
    title: "Let AI analyse your data",
    copy: "AI examines data structures, relationships, formatting differences and inconsistencies to prepare an intelligent migration plan.",
  },
  {
    title: "Review intelligent mappings",
    copy: "Review AI-assisted field mappings, suggested transformations, duplicate records and validation results before approving the migration.",
  },
  {
    title: "Execute your migration",
    copy: "Transfer approved records through supported migration methods, with validation and progress monitoring.",
  },
  {
    title: "Verify and stay connected",
    copy: "Review migration results, investigate exceptions and configure ongoing integrations where required.",
  },
];

const faqs = [
  {
    question: "Is Gberaflow an Excel conversion tool?",
    answer:
      "No. Spreadsheets can be a source, but Gberaflow is an AI-powered migration and integration platform. It analyses operational records, recommends mappings, validates data and prepares a controlled transfer.",
  },
  {
    question: "Does changing software require rebuilding years of records?",
    answer:
      "The purpose of Gberaflow is to carry customers, products, orders, invoices, inventory, suppliers and relationships across with AI-assisted planning, rather than recreating them by hand.",
  },
  {
    question: "Are migration and ongoing integration the same service?",
    answer:
      "No. AI-powered data migration moves records from one system to another. Intelligent system integration keeps approved information aligned between systems that continue to run together.",
  },
  {
    question: "Can every software pair be migrated today?",
    answer:
      "Supported routes depend on the systems, record types and verification required. Common routes can be explored on the Migrations page, and availability for a specific pair is confirmed by enquiry.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="tech-grid absolute inset-0" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div>
            <p className="kicker">AI-Powered Software Migration & Integration</p>
            <h1 className="mt-4 max-w-xl text-4xl md:text-5xl lg:text-[3.4rem]">
              Change your software. Keep your business moving.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-steel">
              Migrate business data, automate complex software transitions and keep your
              systems connected with AI-powered mapping, validation and data intelligence.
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
        <div className="container-page">
          <p className="kicker">AI-powered preparation</p>
          <h2 className="mt-3 max-w-3xl text-3xl md:text-4xl">Complex migrations. Simplified by AI.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-steel">
            Gberaflow is designed to understand different data structures, identify
            relationships, recommend field mappings, detect inconsistencies and reduce the
            manual effort involved in changing business software.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {aiCapabilities.map((item) => (
              <article key={item.title} className="rounded-[14px] border border-line bg-white p-6">
                <Sparkles className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <h3 className="mt-4 text-xl">{item.title}</h3>
                <p className="mt-2 text-steel">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <article className="rounded-[14px] border border-line bg-paper p-6 md:p-8">
            <p className="kicker">AI-powered data migration</p>
            <h2 className="mt-3 text-3xl">Move operational records with a controlled plan.</h2>
            <p className="mt-4 text-steel">
              When a business replaces a CRM, store, accounting system or ERP, years of
              customers, catalogues, invoices and stock history still have to arrive intact
              enough to run the company.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {records.map((record) => (
                <li key={record} className="rounded-[10px] bg-white px-3 py-2 text-sm">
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
            <p className="mono text-xs uppercase tracking-[0.12em] text-mint">Intelligent system integration</p>
            <h2 className="mt-3 text-3xl">Keep separate systems working from the same facts.</h2>
            <p className="mt-4 text-white/75">
              After a move, commerce, CRM, accounting and warehouse tools often remain in
              use together. Integration uses approved events, AI-assisted mapping,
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

      <section className="section-pad">
        <div className="container-page">
          <p className="kicker">Workflow</p>
          <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">Five steps from source system to verified destination.</h2>
          <ol className="mt-10 grid gap-4 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step.title} className="relative rounded-[14px] border border-line bg-white p-4">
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
            <p className="mono text-xs uppercase tracking-[0.12em] text-mint">AI-powered mapping</p>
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
                copy: "Give agencies and SaaS onboarding teams an AI-assisted way to prepare customer records for a new platform.",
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
