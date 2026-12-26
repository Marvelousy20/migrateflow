import {
  CheckCircle2,
  GitCompareArrows,
  Search,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand } from "@/components/marketing/cta-band";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "See how Gberaflow uses AI to analyse source data, recommend mappings, validate records and verify destination results.",
  path: "/how-it-works",
});

const steps = [
  {
    title: "Choose your source and destination",
    copy: "Select the business systems you want to migrate between and identify the records you need to transfer.",
    icon: Workflow,
    illustration: "systems",
  },
  {
    title: "Let AI analyse your data",
    copy: "AI examines data structures, relationships, formatting differences and inconsistencies to prepare an intelligent migration plan.",
    icon: Search,
    illustration: "analyse",
  },
  {
    title: "Review intelligent mappings",
    copy: "Review AI-assisted field mappings, suggested transformations, duplicate records and validation results before approving the migration.",
    icon: GitCompareArrows,
    illustration: "mapping",
  },
  {
    title: "Execute your migration",
    copy: "Transfer approved records through supported migration methods, with appropriate validation and progress monitoring.",
    icon: CheckCircle2,
    illustration: "execute",
  },
  {
    title: "Verify and stay connected",
    copy: "Review migration results, investigate exceptions and configure ongoing integrations where required.",
    icon: ShieldCheck,
    illustration: "verify",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <p className="kicker">AI-powered product</p>
          <h1 className="mt-3 text-4xl md:text-5xl">A controlled path from one system to the next.</h1>
          <p className="mt-5 text-lg leading-8 text-steel">
            Gberaflow is an AI-powered software migration and integration platform.
            Businesses identify their source and destination systems, provide their data,
            and use AI to simplify analysis, mapping, validation and planning. People
            remain responsible for approval, data integrity and verification.
          </p>
        </div>
      </section>
      <section className="pb-16">
        <div className="container-page grid gap-4">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="grid gap-6 rounded-[14px] border border-line bg-white p-6 lg:grid-cols-[88px_1fr_220px] lg:items-center"
            >
              <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                <p className="mono text-2xl text-cobalt">{String(index + 1).padStart(2, "0")}</p>
                <step.icon className="h-6 w-6 text-cobalt" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl">{step.title}</h2>
                <p className="mt-3 max-w-3xl text-steel">{step.copy}</p>
              </div>
              <StepIllustration kind={step.illustration} />
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function StepIllustration({
  kind,
}: {
  kind: (typeof steps)[number]["illustration"];
}) {
  return (
    <div className="rounded-[12px] border border-line bg-paper p-3" aria-hidden="true">
      <svg viewBox="0 0 200 92" className="h-auto w-full">
        {kind === "systems" ? (
          <>
            <rect x="8" y="22" width="70" height="48" rx="10" fill="#FFFFFF" stroke="#DCE2E7" />
            <rect x="122" y="22" width="70" height="48" rx="10" fill="#101D2D" />
            <path d="M82 46 H118" stroke="#2549E8" strokeWidth="2" />
            <text x="43" y="50" textAnchor="middle" fill="#101D2D" fontSize="11">
              Source
            </text>
            <text x="157" y="50" textAnchor="middle" fill="#F5F6F2" fontSize="11">
              Destination
            </text>
          </>
        ) : null}
        {kind === "analyse" ? (
          <>
            <rect x="16" y="16" width="168" height="60" rx="10" fill="#FFFFFF" stroke="#DCE2E7" />
            <rect x="28" y="30" width="70" height="8" rx="4" fill="#2549E8" />
            <rect x="28" y="46" width="112" height="8" rx="4" fill="#BDEEDB" />
            <rect x="28" y="62" width="88" height="8" rx="4" fill="#DCE2E7" />
          </>
        ) : null}
        {kind === "mapping" ? (
          <>
            <rect x="12" y="18" width="58" height="22" rx="6" fill="#FFFFFF" stroke="#DCE2E7" />
            <rect x="130" y="18" width="58" height="22" rx="6" fill="#101D2D" />
            <rect x="12" y="52" width="58" height="22" rx="6" fill="#FFFFFF" stroke="#DCE2E7" />
            <rect x="130" y="52" width="58" height="22" rx="6" fill="#101D2D" />
            <path d="M70 29 H130" stroke="#2549E8" strokeWidth="2" />
            <path d="M70 63 H130" stroke="#2549E8" strokeWidth="2" />
          </>
        ) : null}
        {kind === "execute" ? (
          <>
            <rect x="18" y="28" width="164" height="36" rx="10" fill="#FFFFFF" stroke="#DCE2E7" />
            <rect x="26" y="38" width="108" height="16" rx="8" fill="#2549E8" />
            <circle cx="158" cy="46" r="8" fill="#BDEEDB" />
          </>
        ) : null}
        {kind === "verify" ? (
          <>
            <rect x="20" y="18" width="160" height="56" rx="10" fill="#FFFFFF" stroke="#DCE2E7" />
            <path d="M48 46 l10 10 22-24" stroke="#2549E8" strokeWidth="3" fill="none" />
            <rect x="96" y="34" width="64" height="8" rx="4" fill="#DCE2E7" />
            <rect x="96" y="50" width="44" height="8" rx="4" fill="#BDEEDB" />
          </>
        ) : null}
      </svg>
    </div>
  );
}
