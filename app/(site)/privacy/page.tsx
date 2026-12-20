import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How MigrateFlow handles information entered on this website, including contact enquiries and local workspace records.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-[720px] py-14">
      <p className="kicker">Privacy Policy</p>
      <h1 className="mt-3 text-4xl">How this website handles information</h1>
      <div className="mt-8 space-y-8 text-[17px] leading-8 text-steel">
        <section>
          <h2 className="text-2xl text-ink">Information you provide</h2>
          <p className="mt-3">
            The contact form may collect your full name, business email, company, enquiry
            type, optional source and destination systems, and message. The workspace may
            collect a project name, source and destination categories, record types,
            estimated volume and integration planning details. If you choose a CSV export,
            the file is read in the browser so headers, rows and validation results can be
            shown.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">How information is used</h2>
          <p className="mt-3">
            Contact details are used to prepare an enquiry. Workspace details are used to
            keep a migration or integration plan on this device and to prepare, map and
            validate records you select. Information is not used to run a live transfer to
            another software platform from this website.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Storage and retention</h2>
          <p className="mt-3">
            Project metadata and integration drafts can be saved in this browser so you
            can return to them. CSV record contents stay in memory for the current session
            and are not written to local storage. Prepared contact enquiries remain on the
            page until you copy them or leave. Clearing browser storage, resetting the
            workspace or ending the session removes the corresponding local information.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Local record processing</h2>
          <p className="mt-3">
            When you select a CSV file, parsing, mapping, duplicate checks and date-format
            checks happen on this device. The file is not uploaded as part of those
            workspace steps. Exported mapped files and validation reports are downloaded
            to your device.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Providers and sharing</h2>
          <p className="mt-3">
            This website does not send workspace records or contact enquiries to a mailbox
            or migration service. If you copy an enquiry, sharing is under your control.
            Hosting the website may involve standard technical logs from the hosting
            provider, such as IP address and request time.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Security</h2>
          <p className="mt-3">
            Keep operational records off shared devices. Anyone using the same browser
            may be able to see project metadata stored there. Do not enter passwords, API
            keys or database credentials.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-ink">Your choices</h2>
          <p className="mt-3">
            You can avoid saving a project, clear workspace data in settings, or leave
            without preparing an enquiry. For questions about information handled here,
            use the{" "}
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
