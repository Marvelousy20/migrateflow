import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { contact } from "@/lib/config/contact";
import { footerNav, site } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-steel">
            AI-powered software migration and integration for businesses changing or
            connecting operational systems worldwide.
          </p>
          <p className="mt-3 text-sm">
            <a href={`mailto:${contact.email}`} className="text-steel hover:text-ink">
              {contact.email}
            </a>
          </p>
        </div>
        <FooterColumn title="Product" items={footerNav.product} />
        <FooterColumn title="Company" items={footerNav.company} />
        <FooterColumn title="Legal" items={footerNav.legal} />
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}</p>
          <p>AI-powered migration and integration, with explicit approval.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-steel hover:text-ink">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
