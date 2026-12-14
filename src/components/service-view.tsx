import { pages, priceNotes, process } from "@/content";
import { LeadForm } from "@/components/lead-form";
import { LiveDemo } from "@/components/live-demo";
import { PriceList } from "@/components/price-list";

export function ServiceView({ id }: { id: "apps" | "telegram" | "websites" }) {
  const page = pages[id];
  return (
    <main>
      <section id="hero" className="band">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <h1 className="display-h1 max-w-3xl">{page.h1}</h1>
          <p className="mt-5 max-w-2xl text-base text-ink-muted md:text-lg">{page.intro}</p>
        </div>
      </section>
      <section className="stripe">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="font-display text-[28px] font-bold">{page.includesTitle}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {page.includes.map((item) => (
              <li key={item} className="rounded-2xl border border-line bg-paper-elevated px-4 py-4 text-sm font-medium max-md:pr-16">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="font-display text-[28px] font-bold">{page.stepsTitle}</h2>
          <ol className="mt-4 grid gap-2">
            {process.map((step, index) => (
              <li key={step.title} className="flex gap-3 rounded-2xl border border-line bg-paper-elevated/70 px-4 py-3 text-sm max-md:pr-16">
                <span className="font-mono text-[13px] font-medium text-brand">0{index + 1}</span>
                <span>
                  <span className="font-medium">{step.title}.</span>{" "}
                  <span className="text-ink-muted">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {id === "telegram" ? (
        <section className="stripe">
          <div className="dock-safe mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
            <LiveDemo />
          </div>
        </section>
      ) : null}
      <section className="band">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="mb-4 font-display text-[28px] font-bold">Цены</h2>
          <PriceList ids={[...page.priceIds]} />
          <ul className="mt-4 grid gap-1 text-sm text-ink-muted">
            {priceNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
      <section id="zayavka" className="stripe scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display-h2">Обсудить проект</h2>
            <p className="mt-4 text-ink-muted">Коротко опишите задачу. Точную стоимость назовём после созвона.</p>
          </div>
          <LeadForm />
        </div>
      </section>
    </main>
  );
}
