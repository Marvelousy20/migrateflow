import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { BrowserOnly } from "@/components/workspace/browser-only";
import { WorkspaceProvider } from "@/components/workspace/workspace-provider";

export const metadata: Metadata = {
  title: "Workspace",
  robots: { index: false, follow: false },
};

export const instant = false;

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <WorkspaceProvider>
      <Suspense fallback={<div className="min-h-full bg-paper" />}>
        <WorkspaceShell>
          <BrowserOnly
            fallback={
              <p className="text-steel" role="status">
                Loading workspace…
              </p>
            }
          >
            {children}
          </BrowserOnly>
        </WorkspaceShell>
      </Suspense>
    </WorkspaceProvider>
  );
}
