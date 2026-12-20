import Link from "next/link";
import { site } from "@/lib/config/site";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#101D2D" />
      <rect x="6" y="8" width="13" height="13" rx="2.5" fill="#2549E8" />
      <rect x="21" y="19" width="13" height="13" rx="2.5" fill="#BDEEDB" />
      <path
        d="M19 14.5h5.2c1.6 0 2.8 1.2 2.8 2.8V20"
        stroke="#F5F6F2"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M24.6 18.2 27 20.6l-2.4 2.4"
        stroke="#F5F6F2"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 text-ink">
      <LogoMark />
      <span className="display text-[1.15rem] tracking-tight">{site.name}</span>
    </Link>
  );
}
