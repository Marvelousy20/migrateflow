import Link from "next/link";
import { contact } from "@/lib/config/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Gberaflow collects, processes and stores information for AI-powered software migration, integration and contact enquiries.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-[720px] py-14">
      <p className="kicker">Privacy Policy</p>
      <h1 className="mt-3 text-4xl">How Gberaflow handles information</h1>
      <div className="mt-8 space-y-8 text-[17px] leading-8 text-steel">
        <section>
          <h2 className="text-2xl text-ink">Information collection</h2>
          <p className="mt-3">
            The contact form collects your full name, business email, company, enquiry
            type, optional source and destination systems, and message. The workspace may
            collect a project name, source and destination categories, record types,
            estimated volume and integration planning details.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Business records and uploaded files</h2>
          <p className="mt-3">
            If you select a CSV export, the file is read in the browser so headers, rows
            and validation results can be shown. Full record contents stay in memory for
            the current session and are not written to local storage. Do not upload
            passwords, API keys or database credentials.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Data processing and AI usage</h2>
          <p className="mt-3">
            Contact details are used to deliver and respond to an enquiry. Workspace
            details are used to keep a migration or integration plan and to prepare, map
            and validate records you select. When you request AI-assisted mapping, source
            headers, destination field names and a small sample of row values are sent to
            the server and then to the configured AI provider so mapping suggestions can
            be generated. Those suggestions remain subject to your review and approval.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Data storage and retention</h2>
          <p className="mt-3">
            Project metadata and integration drafts can be saved in this browser so you
            can return to them. CSV contents remain in the current session only. Contact
            enquiries are transmitted to Gberaflow and retained as business
            correspondence for as long as needed to respond and manage the request.
            Clearing browser storage, resetting the workspace or ending the session
            removes the corresponding local information.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Third-party service providers</h2>
          <p className="mt-3">
            Enquiry delivery uses an email delivery provider. AI mapping uses a
            configured model provider. Hosting may involve standard technical logs such
            as IP address and request time. These providers process information only to
            deliver the relevant service.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Data security</h2>
          <p className="mt-3">
            API keys remain on the server. Keep operational records off shared devices.
            Anyone using the same browser may be able to see project metadata stored
            there. No security certification is claimed on this page.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">User privacy rights</h2>
          <p className="mt-3">
            You can avoid saving a project, clear workspace data in settings, or leave
            without sending an enquiry. You may ask to access, correct or delete enquiry
            information held as business correspondence, subject to applicable law.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Contact information</h2>
          <p className="mt-3">
            For privacy questions, email{" "}
            <a href={`mailto:${contact.email}`} className="font-medium text-cobalt">
              {contact.email}
            </a>{" "}
            or use the{" "}
            <Link href="/contact?type=privacy" className="font-medium text-cobalt">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
