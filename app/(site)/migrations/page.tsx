import { CtaBand } from "@/components/marketing/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { exampleRoutes } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Migrations",
  description:
    "Plan CRM, commerce, accounting, ERP and database migrations with AI-assisted mapping, preparation and verification.",
  path: "/migrations",
});

const categories = [
  {
    title: "CRM systems",
    copy: "Customer records, leads, sales pipelines and communication histories, subject to the fields each platform can receive.",
  },
  {
    title: "E-commerce platforms",
    copy: "Product catalogues, customers, orders and supported product media when the destination route allows them.",
  },
  {
    title: "Accounting systems",
    copy: "Invoices, expenses, customer balances and historical records that finance teams still need after a system change.",
  },
  {
    title: "ERP and inventory",
    copy: "Suppliers, products, warehouse stock and operational records that keep fulfilment and purchasing running.",
  },
  {
    title: "Legacy databases and file exports",
    copy: "Authorized extracts from custom databases, backups or supported files when a direct connector is not the starting point.",
  },
];

export default function MigrationsPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="kicker">Migrations</p>
            <h1 className="mt-3 text-4xl md:text-5xl">Carry the records the business still runs on.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-steel">
              A migration is a one-time move of operational records from a source system to
              a destination. Planning starts with spreadsheet-to-CRM and catalogue routes,
              then expands as supported connectors are confirmed.
            </p>
          </div>
          <div className="rounded-[14px] border border-line bg-white p-5">
            <p className="text-sm font-semibold">Need a different pair?</p>
            <p className="mt-2 text-sm text-steel">
              Send the source, destination and record types. Availability is confirmed
              against supported scope.
            </p>
            <div className="mt-4">
              <ButtonLink href="/contact">Enquire about a route</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {categories.map((item) => (
            <article key={item.title} className="rounded-[14px] border border-line bg-white p-6">
              <h2 className="text-2xl">{item.title}</h2>
              <p className="mt-3 text-steel">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <p className="kicker">Example routes</p>
          <h2 className="mt-3 text-3xl">Common migration needs, not live integrations.</h2>
          <p className="mt-3 max-w-2xl text-steel">
            These pairs illustrate the kinds of moves businesses ask for. They are not
            connected systems, partnerships or a statement of current availability.
          </p>
          <div className="mt-8 overflow-x-auto rounded-[14px] border border-line bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-paper text-steel">
                <tr>
                  <th className="px-4 py-3 font-medium">Source</th>
                  <th className="px-4 py-3 font-medium">Destination</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                </tr>
              </thead>
              <tbody>
                {exampleRoutes.map((route) => (
                  <tr key={`${route.source}-${route.destination}`} className="border-t border-line">
                    <td className="px-4 py-3">{route.source}</td>
                    <td className="px-4 py-3">{route.destination}</td>
                    <td className="px-4 py-3 text-steel">{route.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand title="Start with the systems and records you need to keep." />
    </>
  );
}
