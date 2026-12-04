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
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-6xl">{pages.portfolio.h1}</h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-muted">{pages.portfolio.intro}</p>
        <div className="mt-10">
          <PortfolioGrid />
        </div>
      </section>
      <section id="zayavka" className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-3xl font-semibold">Обсудить проект</h2>
          <p className="mt-4 text-ink-muted">Если ниша похожа — напишите, соберём такой же контур под вас.</p>
        </div>
        <LeadForm />
      </section>
    </main>
  );
}
