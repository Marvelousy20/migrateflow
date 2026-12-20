"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Menu,
  Settings,
  Share2,
  TableProperties,
  X,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";

const items = [
  { href: "/workspace", label: "Overview", icon: LayoutDashboard },
  { href: "/workspace/projects", label: "Migration projects", icon: FolderKanban },
  { href: "/workspace/preparation", label: "Data preparation", icon: TableProperties },
  { href: "/workspace/validation", label: "Validation", icon: CheckSquare },
  { href: "/workspace/integrations", label: "Integrations", icon: Share2 },
  { href: "/workspace/settings", label: "Settings", icon: Settings },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-1 bg-paper">
      <aside className="hidden w-64 shrink-0 border-r border-line bg-white lg:flex lg:flex-col">
        <div className="border-b border-line px-5 py-4">
          <Logo href="/workspace" />
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Workspace">
          {items.map((item) => {
            const active =
              item.href === "/workspace"
                ? pathname === "/workspace"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-[10px] px-3 py-2.5 text-sm font-medium ${
                  active ? "bg-mint/60 text-ink" : "text-steel hover:bg-paper hover:text-ink"
                }`}
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-line p-4">
          <Link href="/" className="text-sm text-steel hover:text-ink">
            Back to website
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:hidden">
          <Logo href="/workspace" />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">{open ? "Close workspace menu" : "Open workspace menu"}</span>
          </button>
        </header>
        {open ? (
          <nav className="border-b border-line bg-white p-3 lg:hidden" aria-label="Workspace mobile">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-[10px] px-3 py-3 text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
        <main id="content" className="flex-1 px-4 py-6 md:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
