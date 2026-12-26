import { Suspense } from "react";
import { ContactForm } from "@/components/marketing/contact-form";
import { contact } from "@/lib/config/contact";
import { pageMetadata } from "@/lib/metadata";

export const instant = false;

export const metadata = pageMetadata({
  title: "Contact us",
  description:
    "Enquire about AI-powered migration, ongoing integration, enterprise scope, white-label delivery or SaaS onboarding.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="kicker">Contact us</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Tell us which systems and records matter.</h1>
          <p className="mt-5 text-lg text-steel">
            Use this form for migration planning, ongoing integration, enterprise scope,
            white-label delivery, SaaS onboarding or privacy questions. Include the source
            and destination when you know them. You can also email{" "}
            <a href={`mailto:${contact.email}`} className="font-medium text-cobalt">
              {contact.email}
            </a>
            .
          </p>
          <div className="mt-8 space-y-4">
            {[
              { title: "Migration", copy: "Source, destination, record types and estimated volume." },
              { title: "Integration", copy: "Systems that need to stay aligned after a move." },
              { title: "Enterprise and partners", copy: "Complex estates, agencies and SaaS onboarding." },
            ].map((item) => (
              <div key={item.title} className="rounded-[12px] border border-line bg-white p-4">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-steel">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[14px] border border-line bg-white p-6">
          <Suspense fallback={<p className="text-steel">Loading enquiry form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
