import { CtaBand } from "@/components/marketing/cta-band";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Solutions",
  description:
    "AI-powered migration and integration for SMEs, commerce operators, manufacturers, enterprises, agencies and SaaS onboarding teams.",
  path: "/solutions",
});

const solutions = [
  {
    title: "Small and medium-sized businesses",
    copy: "Replace ageing tools or spreadsheet operations without abandoning customer, supplier and invoice history.",
  },
  {
    title: "E-commerce companies",
    copy: "Plan catalogue, customer and order moves when a store platform, marketplace setup or fulfilment stack changes.",
  },
  {
    title: "Manufacturing companies",
    copy: "Carry product, supplier and inventory records into a system that can support purchasing and warehouse operations.",
  },
  {
    title: "Large corporations",
    copy: "Scope multi-entity migrations where volume, verification and access controls need a formal engagement.",
  },
  {
    title: "Implementation agencies",
    copy: "Prepare client records with AI-assisted mappings and visible approvals instead of undocumented spreadsheet work.",
  },
  {
    title: "SaaS onboarding teams",
    copy: "Bring a new customer’s operational records onto the platform with a repeatable preparation and review path.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <p className="kicker">AI-powered solutions</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Different operators. The same need to keep records usable.</h1>
          <p className="mt-5 text-lg leading-8 text-steel">
            Gberaflow is an AI-powered migration and integration platform for businesses
            worldwide. Dates, currencies, time zones and record structures vary by market,
            so preparation has to respect the source data rather than assume a single
            format.
          </p>
        </div>
      </section>
      <section className="pb-8">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {solutions.map((item) => (
            <article key={item.title} className="rounded-[14px] border border-line bg-white p-6">
              <h2 className="text-2xl">{item.title}</h2>
              <p className="mt-3 text-steel">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
