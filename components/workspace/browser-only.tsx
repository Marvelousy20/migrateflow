"use client";

import { Suspense, use, type ReactNode } from "react";
import { browser } from "react-dom";

function BrowserReady({ children }: { children: ReactNode }) {
  use(browser());
  return children;
}

export function BrowserOnly({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback: ReactNode;
}) {
  return (
    <Suspense fallback={fallback}>
      <BrowserReady>{children}</BrowserReady>
    </Suspense>
  );
}
