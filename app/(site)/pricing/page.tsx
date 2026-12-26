import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq";
import { ButtonLink } from "@/components/ui/button";
import { enquiryHref, type EnquiryType } from "@/lib/config/contact";
import { pricing } from "@/lib/config/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Migration fees from $149 and ongoing integration from $49/month. Final cost depends on data volume, complexity, source and destination systems, and verification requirements.",
  path: "/pricing",
});

const faqs = [
  {
    question: "Are these one-time fees or subscriptions?",
    answer:
      "Starter Migration, Business Migration and Enterprise Migration are one-time fees. Ongoing Integration is a separate monthly plan. The two are quoted independently.",
  },
  {
    question: "What changes the migration price?",
    answer:
      "Final migration costs depend on data volume, complexity, source and destination systems, and verification requirements. A quote confirms scope before work begins.",
  },
  {
    question: "Do these plans include unlimited records?",
    answer:
      "No. Allowances are not unlimited. Volume and record types are agreed for each engagement.",
  },
  {
    question: "Can I pay online today?",
    answer:
      "A migration or integration begins with a quote so scope, volume and verification can be confirmed. Online checkout is not required for a scoped engagement.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <p className="kicker">AI-powered pricing</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Migration fees and integration plans, kept distinct.</h1>
          <p className="mt-5 text-lg leading-8 text-steel">
            Commercial rates are shown in USD. Final migration costs depend on data
            volume, complexity, source and destination systems, and verification
            requirements. Every engagement starts with a quote.
          </p>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-page grid gap-4 lg:grid-cols-3">
          {pricing.migrations.map((plan) => (
            <article key={plan.id} className="flex flex-col rounded-[14px] border border-line bg-white p-6">
              <p className="mono text-xs uppercase tracking-[0.12em] text-cobalt">{plan.cadence}</p>
              <h2 className="mt-3 text-2xl">{plan.name}</h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight">{plan.price}</p>
              <p className="mt-3 text-steel">{plan.summary}</p>
              <ul className="mt-5 space-y-2 text-sm text-steel">
                {plan.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="mt-6">
                <ButtonLink
                  href={enquiryHref(plan.enquiryType as EnquiryType)}
                  variant={plan.id === "business" ? "primary" : "secondary"}
                >
                  Request a quote
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page rounded-[14px] bg-ink p-6 text-white md:p-8">
          <p className="mono text-xs uppercase tracking-[0.12em] text-mint">Recurring</p>
          <div className="mt-3 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h2 className="text-3xl">{pricing.integration.name}</h2>
              <p className="mt-3 text-3xl font-semibold">{pricing.integration.price}</p>
              <p className="mt-3 max-w-2xl text-white/75">{pricing.integration.summary}</p>
              <ul className="mt-5 space-y-2 text-sm text-white/75">
                {pricing.integration.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div>
              <ButtonLink href={enquiryHref("integration")} variant="inverse">
                Enquire about integration
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {pricing.packages.map((item) => (
            <article key={item.name} className="rounded-[14px] border border-line bg-white p-6">
              <p className="mono text-xs uppercase tracking-[0.12em] text-cobalt">Custom pricing</p>
              <h2 className="mt-3 text-2xl">{item.name}</h2>
              <p className="mt-3 text-steel">{item.summary}</p>
              <div className="mt-5">
                <ButtonLink href={enquiryHref(item.enquiryType as EnquiryType)} variant="secondary">
                  Send a scoped enquiry
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker">Pricing questions</p>
            <h2 className="mt-3 text-3xl">What a quote needs to confirm.</h2>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
