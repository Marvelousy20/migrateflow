export const site = {
  name: "MigrateFlow",
  tagline: "Change your software. Keep your business moving.",
  description:
    "Move business data between software platforms, automate complex migrations and keep your systems connected with AI-powered data intelligence.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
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
