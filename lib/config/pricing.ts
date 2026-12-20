export const pricing = {
  currency: "USD",
  migrations: [
    {
      id: "starter",
      name: "Starter migration",
      price: "From $149",
      cadence: "One-time",
      summary: "File-based migration with a defined record scope.",
      points: [
        "One source export and one destination schema",
        "Field mapping and local validation review",
        "Defined record types agreed before work begins",
      ],
    },
    {
      id: "business",
      name: "Business migration",
      price: "From $499",
      cadence: "One-time",
      summary: "Multiple record types with a scoped assessment.",
      points: [
        "Customers, products, orders or related operational records",
        "Relationship and duplicate review before transfer",
        "Verification plan matched to the agreed route",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Custom quote",
      cadence: "Scoped engagement",
      summary: "Complex routes, higher volume and controlled cutover.",
      points: [
        "Legacy databases, ERP estates and multi-entity records",
        "Security, access and verification requirements confirmed by quote",
        "Implementation support for agencies and internal teams",
      ],
    },
  ],
  integration: {
    name: "Ongoing integration",
    price: "From $49/month",
    summary:
      "Authorized synchronization between supported systems. Scope, events and usage are confirmed by quote.",
    points: [
      "Approved events, mapping and validation",
      "Synchronization monitoring and exception review",
      "Usage and supported routes confirmed before activation",
    ],
  },
  packages: [
    {
      name: "White-label migration",
      summary:
        "Scoped enquiry for software companies that need migration delivery under their own customer experience.",
    },
    {
      name: "SaaS onboarding",
      summary:
        "Scoped enquiry for SaaS teams bringing customer records onto a new platform during implementation.",
    },
  ],
} as const;
