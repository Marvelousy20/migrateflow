import { CtaBand } from "@/components/marketing/cta-band";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "MigrateFlow is designed to make data migration and system integration more understandable, controlled and reliable.",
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
              We believe changing business software should not mean losing the knowledge a
              company has built over years. MigrateFlow is designed to make data migration
              and system integration more understandable, controlled and reliable. Our
              approach combines intelligent data preparation with explicit approvals and
              verifiable outcomes.
            </p>
          </div>
          <aside className="rounded-[14px] border border-line bg-white p-6">
            <p className="kicker">Mission</p>
            <p className="mt-4 text-steel">
              Help businesses change and connect software systems without manually
              rebuilding the operational records those systems depend on.
            </p>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-white">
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
            <article key={item.title} className="rounded-[14px] bg-paper p-5">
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
