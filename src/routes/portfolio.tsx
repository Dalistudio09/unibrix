import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/lead-form";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { pages } from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () =>
    pageHead({
      title: pages.portfolio.seoTitle,
      description: pages.portfolio.seoDescription,
      path: pages.portfolio.path,
    }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <main>
      <section className="band">
        <div id="hero" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-24">
          <h1 className="display-h1 max-w-3xl">{pages.portfolio.h1}</h1>
        </div>
        <div className="dock-safe mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 md:pb-24">
          <PortfolioGrid />
        </div>
      </section>
      <section id="zayavka" className="stripe scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display-h2">Обсудить проект</h2>
            <p className="mt-4 text-ink-muted">Если ниша похожа — напишите, соберём такой же контур под вас.</p>
          </div>
          <LeadForm />
        </div>
      </section>
    </main>
  );
}
