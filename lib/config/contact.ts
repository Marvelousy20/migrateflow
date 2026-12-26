export const contact = {
  email: "admin@gberaflow.com",
  phone: null as string | null,
  address: null as string | null,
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

export function isEnquiryType(value: string | null | undefined): value is EnquiryType {
  return enquiryTypes.some((item) => item.value === value);
}

export function enquiryHref(type?: EnquiryType) {
  return type ? `/contact?type=${type}` : "/contact";
}
