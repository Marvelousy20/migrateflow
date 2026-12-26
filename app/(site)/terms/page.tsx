import Link from "next/link";
import { contact } from "@/lib/config/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms for using the Gberaflow AI-powered software migration and integration platform.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="container-page max-w-[720px] py-14">
      <p className="kicker">Terms of Service</p>
      <h1 className="mt-3 text-4xl">Using Gberaflow</h1>
      <div className="mt-8 space-y-8 text-[17px] leading-8 text-steel">
        <section>
          <h2 className="text-2xl text-ink">Authorised platform usage</h2>
          <p className="mt-3">
            Use this website to learn about Gberaflow, send an enquiry, or prepare a
            migration or integration in the workspace. Only process records you are
            authorised to handle. Do not use the platform to access another
            organisation’s systems or to interfere with the service.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">User responsibilities and data ownership</h2>
          <p className="mt-3">
            You keep ownership of the business records you provide. You are responsible
            for the accuracy of information you enter, for obtaining any permissions
            required to export or move those records, and for reviewing mappings,
            duplicates and corrections before relying on an output.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Migration and integration scope</h2>
          <p className="mt-3">
            Gberaflow provides AI-powered data migration and intelligent system
            integration. Not every software pair, record type or feature is supported.
            Example routes describe common needs. Availability, volume and verification
            requirements are confirmed for a specific engagement. Workspace preparation
            and validation are not a completed destination migration.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">AI-generated recommendations</h2>
          <p className="mt-3">
            AI may interpret structures, propose mappings and identify likely issues.
            AI output is a recommendation. It requires human review and approval.
            Uncertain corrections should be confirmed rather than assumed.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Data validation and approval responsibilities</h2>
          <p className="mt-3">
            Deterministic validation can highlight required-field, duplicate and
            formatting issues in a selected file. You remain responsible for approving
            mappings and for confirming that a destination system has received the
            records required for the engagement.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Commercial terms</h2>
          <p className="mt-3">
            Published prices are commercial rates. Final migration costs depend on data
            volume, complexity, source and destination systems, and verification
            requirements. A migration fee, integration plan or partner package applies
            only when a commercial agreement is confirmed. An enquiry or workspace
            project does not create a paid engagement. Online checkout is not required.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Intellectual property</h2>
          <p className="mt-3">
            The Gberaflow name, visual identity and website content belong to their
            respective owners. You may not copy the product materials for a competing
            service without permission.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Third-party software</h2>
          <p className="mt-3">
            Source and destination software names identify systems a business may use.
            They do not imply a partnership, endorsement or live connection unless a
            supported route is confirmed for an engagement.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Limitations of liability</h2>
          <p className="mt-3">
            The website and workspace are provided for planning, preparation, mapping
            and review. To the extent permitted by applicable law, Gberaflow is not
            liable for decisions made from unreviewed mappings, incomplete source files
            or records handled outside an agreed engagement. Nothing on this website
            guarantees a lossless migration or uninterrupted operations.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Contact information</h2>
          <p className="mt-3">
            Questions about these terms can be sent to{" "}
            <a href={`mailto:${contact.email}`} className="font-medium text-cobalt">
              {contact.email}
            </a>{" "}
            or submitted on the{" "}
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
