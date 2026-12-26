export const site = {
  name: "Gberaflow",
  title: "Gberaflow — AI-Powered Software Migration & Integration",
  tagline: "Change your software. Keep your business moving.",
  description:
    "Gberaflow is an AI-powered software migration and integration platform that helps businesses transfer operational data, automate intelligent field mapping, validate records and connect business systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gberaflow.com",
  locale: "en",
} as const;

export const navItems = [
  { href: "/how-it-works", label: "Product" },
  { href: "/integrations", label: "Integrations" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
] as const;

export const footerNav = {
  product: [
    { href: "/how-it-works", label: "How it works" },
    { href: "/migrations", label: "Migrations" },
    { href: "/integrations", label: "Integrations" },
    { href: "/solutions", label: "Solutions" },
    { href: "/pricing", label: "Pricing" },
    { href: "/workspace", label: "Workspace" },
  ],
  company: [
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact us" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

export const publicPaths = [
  "",
  "/how-it-works",
  "/migrations",
  "/integrations",
  "/solutions",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
] as const;
