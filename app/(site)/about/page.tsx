import { CtaBand } from "@/components/marketing/cta-band";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Gberaflow is an AI-powered technology business helping organisations worldwide modernise and connect their software systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="kicker">About us</p>
            <h1 className="mt-3 text-4xl md:text-5xl">Changing software should not erase operating knowledge.</h1>
            <p className="mt-5 text-lg leading-8 text-steel">
              Gberaflow is an AI-powered technology business helping organisations
              worldwide modernise and connect their software systems. We believe changing
              business software should not mean losing the knowledge a company has built
              over years.
            </p>
          </div>
          <div className="grid gap-4">
            <aside className="rounded-[14px] border border-line bg-white p-6">
              <p className="kicker">Our mission</p>
              <p className="mt-4 text-steel">
                To simplify business software transitions through intelligent data
                migration, automation and reliable system integration.
              </p>
            </aside>
            <aside className="rounded-[14px] border border-line bg-white p-6">
              <p className="kicker">Our vision</p>
              <p className="mt-4 text-steel">
                To create a world where businesses can change, upgrade and connect their
                software without unnecessary disruption or loss of valuable operational
                knowledge.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <article>
            <p className="kicker">The challenge</p>
            <h2 className="mt-3 text-3xl">Software changes often put operating history at risk.</h2>
            <p className="mt-4 text-steel">
              Businesses moving between platforms commonly face incompatible data
              structures, manual field mapping, fragmented records and operational
              disruption. Spreadsheet work can carry records across, but it rarely
              preserves relationships, validation or a clear approval trail.
            </p>
          </article>
          <article>
            <p className="kicker">The AI-powered approach</p>
            <h2 className="mt-3 text-3xl">Intelligent preparation, with people still in control.</h2>
            <p className="mt-4 text-steel">
              Gberaflow uses AI to interpret source structures, recommend field mappings,
              detect inconsistencies and support validation. Human approval remains
              central. A migration is complete only when critical records can be compared
              and exceptions investigated.
            </p>
          </article>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Understand the source",
              copy: "Records, relationships and inconsistencies are examined before a transfer is treated as ready.",
            },
            {
              title: "Keep approvals explicit",
              copy: "Mappings, duplicate candidates and corrections stay reviewable. Uncertain changes are not invented.",
            },
            {
              title: "Verify what moved",
              copy: "A migration is complete only when critical records can be compared and exceptions investigated.",
            },
          ].map((item) => (
            <article key={item.title} className="rounded-[14px] bg-white p-5">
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
