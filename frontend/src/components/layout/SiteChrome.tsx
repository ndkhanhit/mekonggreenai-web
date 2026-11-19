"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";

function SiteChromeContent({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return <main id="main-content" className="flex-1">{children}</main>;
  return <><Navbar /><main id="main-content" className="flex-1">{children}</main>{footer}</>;
}

export function SiteChrome({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  return (
    <Suspense fallback={<><Navbar /><main id="main-content" className="flex-1">{children}</main>{footer}</>}>
      <SiteChromeContent footer={footer}>{children}</SiteChromeContent>
    </Suspense>
  );
}
