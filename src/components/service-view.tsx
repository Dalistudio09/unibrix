import { contacts, liveDemo, pages, priceNotes, process } from "@/content";
import { LeadForm } from "@/components/lead-form";
import { PriceList } from "@/components/price-list";
import { Button } from "@/components/ui/button";

export function ServiceView({ id }: { id: "apps" | "telegram" | "websites" }) {
  const page = pages[id];
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-6xl">{page.h1}</h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-muted">{page.intro}</p>
      </section>
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-2xl font-semibold">{page.includesTitle}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {page.includes.map((item) => (
            <li key={item} className="rounded-2xl border border-line bg-paper-elevated px-4 py-4 text-sm font-medium">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-2xl font-semibold">{page.stepsTitle}</h2>
        <ol className="mt-4 grid gap-2">
          {process.map((step, index) => (
            <li key={step.title} className="flex gap-3 rounded-2xl border border-line px-4 py-3 text-sm">
              <span className="font-semibold text-brand">0{index + 1}</span>
              <span>
                <span className="font-medium">{step.title}.</span>{" "}
                <span className="text-ink-muted">{step.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      {id === "telegram" ? (
        <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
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
      ) : null}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="mb-4 font-display text-2xl font-semibold">Цены</h2>
        <PriceList ids={[...page.priceIds]} />
        <ul className="mt-4 grid gap-1 text-sm text-ink-muted">
          {priceNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
      <section id="zayavka" className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-3xl font-semibold">Обсудить проект</h2>
          <p className="mt-4 text-ink-muted">Коротко опишите задачу. Точную стоимость назовём после созвона.</p>
        </div>
        <LeadForm />
      </section>
    </main>
  );
}
