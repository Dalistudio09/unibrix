import type { ReactNode } from "react";
import { FloatDock } from "@/components/layout/float-dock";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-transparent text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-3 focus:py-2 focus:text-on-brand"
      >
        К содержанию
      </a>
      <Header />
      <div id="content" className="flex-1 max-md:pb-[72px]">
        {children}
      </div>
      <Footer />
      <FloatDock />
    </div>
  );
}
