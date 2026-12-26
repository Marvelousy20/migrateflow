import { ButtonLink } from "@/components/ui/button";
import { enquiryHref } from "@/lib/config/contact";

export function CtaBand({
  title = "Plan the move before records leave the source system.",
  copy = "Start a migration project, or send a scoped enquiry if you need a supported route confirmed.",
  enquiryType = "migration",
}: {
  title?: string;
  copy?: string;
  enquiryType?: "migration" | "integration" | "enterprise" | "white-label" | "onboarding";
}) {
  return (
    <section className="section-pad">
      <div className="container-page overflow-hidden rounded-[14px] bg-cobalt px-6 py-10 text-white md:px-10">
        <div className="grid gap-6 md:grid-cols-[1.4fr_auto] md:items-end">
          <div>
            <p className="mono text-xs uppercase tracking-[0.14em] text-mint">Next step</p>
            <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">{title}</h2>
            <p className="mt-3 max-w-xl text-white/85">{copy}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/workspace/projects/new" variant="inverse">
              Start a migration
            </ButtonLink>
            <ButtonLink
              href={enquiryHref(enquiryType)}
              variant="secondary"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              Request a quote
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
