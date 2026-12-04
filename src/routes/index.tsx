import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { DeviceStage } from "@/components/device-stage";
import { FaqJsonLd, OrganizationJsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { PriceList } from "@/components/price-list";
import { Button } from "@/components/ui/button";
import {
  contacts,
  faq,
  hero,
  liveDemo,
  priceNotes,
  process,
  services,
  site,
  why,
} from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: site.title,
      description: site.description,
      path: "/",
    }),
  component: Home,
});

function Home() {
  return (
    <main>
      <OrganizationJsonLd />
      <FaqJsonLd />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm font-semibold text-brand">{site.domain}</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">{hero.title}</h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted">{hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/" hash="zayavka">
                {hero.primaryCta}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={contacts.miniApp.href} target="_blank" rel="noreferrer">
                {hero.secondaryCta}
              </a>
            </Button>
          </div>
        </div>
        <DeviceStage />
      </section>

      <section className="mx-auto grid max-w-6xl gap-3 px-4 pb-16 sm:px-6 md:grid-cols-3">
        {services.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="flex min-h-44 flex-col justify-between rounded-2xl border border-line bg-paper-elevated p-5 shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-display text-2xl font-semibold leading-tight">{item.title}</span>
              <ArrowUpRight className="size-5 shrink-0 text-brand" />
            </span>
            <span className="mt-6 text-sm leading-relaxed text-ink-muted">{item.line}</span>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-navy-elevated p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold">{liveDemo.title}</h2>
            <p className="mt-3 text-ink-muted">{liveDemo.body}</p>
          </div>
          <Button asChild size="lg">
            <a href={contacts.miniApp.href} target="_blank" rel="noreferrer">
              {liveDemo.cta}
            </a>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Портфолио</h2>
          <Link to="/portfolio" className="hidden text-sm font-semibold text-brand sm:inline">
            Все проекты
          </Link>
        </div>
        <PortfolioGrid showFilter={false} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 font-display text-3xl font-semibold sm:text-4xl">Как идём к запуску</h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-line bg-paper-elevated p-5">
              <p className="text-sm font-semibold text-brand">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="mb-6 font-display text-3xl font-semibold sm:text-4xl">Цены</h2>
        <PriceList />
        <ul className="mt-4 grid gap-1 text-sm text-ink-muted">
          {priceNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 font-display text-3xl font-semibold sm:text-4xl">Почему мы</h2>
        <ul className="grid gap-3 md:grid-cols-2">
          {why.map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-paper-elevated p-5">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="mb-6 font-display text-3xl font-semibold sm:text-4xl">{faq.title}</h2>
        <div className="divide-y divide-line rounded-2xl border border-line">
          {faq.items.map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span className="text-brand" aria-hidden>
                    +
                  </span>
                </span>
              </summary>
              <p className="pt-3 text-sm leading-relaxed text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="zayavka" className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
        <div>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Обсудить проект</h2>
          <p className="mt-4 text-ink-muted">Имя, контакт и бюджет. Ответим и назовём срок после короткого созвона.</p>
        </div>
        <LeadForm />
      </section>
    </main>
  );
}
