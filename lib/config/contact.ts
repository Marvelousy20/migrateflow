export const contact = {
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  deliveryConfigured: false,
} as const;

export const enquiryTypes = [
  { value: "migration", label: "Migration" },
  { value: "integration", label: "Ongoing integration" },
  { value: "enterprise", label: "Enterprise" },
  { value: "white-label", label: "White-label" },
  { value: "onboarding", label: "SaaS onboarding" },
  { value: "privacy", label: "Privacy" },
  { value: "other", label: "Other" },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]["value"];
