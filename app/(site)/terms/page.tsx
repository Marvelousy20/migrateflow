import Link from "next/link";
import { contact } from "@/lib/config/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms for using the Gberaflow website and local migration workspace.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="container-page max-w-[720px] py-14">
      <p className="kicker">Terms of Service</p>
      <h1 className="mt-3 text-4xl">Using Gberaflow</h1>
      <div className="mt-8 space-y-8 text-[17px] leading-8 text-steel">
        <section>
          <h2 className="text-2xl text-ink">Authorized use</h2>
          <p className="mt-3">
            Use this website to learn about Gberaflow, prepare an enquiry, or plan a
            migration or integration in the local workspace. Only process records you are
            authorized to handle. Do not use the website to access another organisation’s
            systems or to interfere with the service.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Your responsibilities</h2>
          <p className="mt-3">
            You are responsible for the accuracy of information you enter, for obtaining
            any permissions required to export or move business records, and for reviewing
            mappings, duplicates and corrections before relying on an output.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Data accuracy</h2>
          <p className="mt-3">
            Source files and destination schemas may be incomplete or inconsistent. Local
            validation can highlight issues in a selected file. It does not confirm that a
            destination system has received or accepted those records.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">AI review</h2>
          <p className="mt-3">
            Gberaflow is designed to use AI to interpret structures, propose mappings
            and identify likely issues. AI output requires human review. Uncertain
            corrections should be approved rather than assumed. Nothing on this website
            guarantees a lossless migration or uninterrupted operations.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Supported scope</h2>
          <p className="mt-3">
            Not every software pair, record type or feature is supported. Example routes
            describe common needs. Availability, volume and verification requirements are
            confirmed for a specific engagement.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Intellectual property</h2>
          <p className="mt-3">
            The Gberaflow name, visual identity and website content belong to their
            respective owners. You keep rights in the business records you provide. You
            may not copy the product materials for a competing service without permission.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Third parties</h2>
          <p className="mt-3">
            Source and destination software names identify systems a business may use.
            They do not imply a partnership, endorsement or live connection. This website
            does not connect to those platforms or transfer records into them.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Commercial terms</h2>
          <p className="mt-3">
            Published prices are proposed offerings. A migration fee, integration plan or
            partner package applies only when a commercial agreement is confirmed. An
            enquiry or workspace project does not create a paid engagement.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Liability</h2>
          <p className="mt-3">
            The website and local workspace are provided for planning, preparation and
            review. To the extent permitted by applicable law, Gberaflow is not liable
            for decisions made from unreviewed mappings, incomplete source files or
            records handled outside an agreed engagement.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Contact</h2>
          <p className="mt-3">
            Questions about these terms can be sent to{" "}
            <a href={`mailto:${contact.email}`} className="font-medium text-cobalt">
              {contact.email}
            </a>{" "}
            or prepared on the{" "}
            <Link href="/contact" className="font-medium text-cobalt">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
