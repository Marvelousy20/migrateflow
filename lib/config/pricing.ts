export const pricing = {
  currency: "USD",
  migrations: [
    {
      id: "starter",
      name: "Starter Migration",
      price: "From $149",
      cadence: "One-time",
      enquiryType: "migration",
      summary: "AI-assisted file-based migration with a defined record scope.",
      points: [
        "One source export and one destination schema",
        "Intelligent field mapping and validation review",
        "Defined record types agreed before work begins",
      ],
    },
    {
      id: "business",
      name: "Business Migration",
      price: "From $499",
      cadence: "One-time",
      enquiryType: "migration",
      summary: "Multiple record types with AI-assisted mapping and a scoped assessment.",
      points: [
        "Customers, products, orders or related operational records",
        "Relationship and duplicate review before transfer",
        "Verification plan matched to the agreed route",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise Migration",
      price: "Custom pricing",
      cadence: "Scoped engagement",
      enquiryType: "enterprise",
      summary: "Complex routes, higher volume and controlled cutover.",
      points: [
        "Legacy databases, ERP estates and multi-entity records",
        "Security, access and verification requirements confirmed by quote",
        "Implementation support for agencies and internal teams",
      ],
    },
  ],
  integration: {
    name: "Ongoing Integration",
    price: "From $49/month",
    enquiryType: "integration",
    summary:
      "Intelligent synchronization between supported systems. Scope, events and usage are confirmed by quote.",
    points: [
      "Approved events, AI-assisted mapping and validation",
      "Synchronization monitoring and exception review",
      "Usage and supported routes confirmed before activation",
    ],
  },
  packages: [
    {
      name: "White-label Migration",
      enquiryType: "white-label",
      summary:
        "Custom pricing for software companies that need AI-powered migration delivery under their own customer experience.",
    },
    {
      name: "SaaS Onboarding",
      enquiryType: "onboarding",
      summary:
        "Custom pricing for SaaS teams bringing customer records onto a new platform during implementation.",
    },
  ],
} as const;
