import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BreadcrumbJsonLd } from "@/components/json-ld";

export function LegalPage({
  path,
  title,
  intro,
  children,
}: {
  path: "/about" | "/privacy" | "/terms";
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: title, path },
        ]}
      />
      <section id="hero" className="band">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
          <nav aria-label="Хлебные крошки" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[13px] text-ink-muted">
              <li>
                <Link to="/" className="hover:text-brand">
                  Главная
                </Link>
              </li>
              <li aria-hidden className="text-ink-subtle">
                /
              </li>
              <li className="text-ink">{title}</li>
            </ol>
          </nav>
          <h1 className="max-w-full font-display text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] break-words md:text-[56px]">
            {title}
          </h1>
          <p className="mt-5 text-base text-ink-muted md:text-lg">{intro}</p>
        </div>
      </section>
      <section className="stripe">
        <article className="legal-copy dock-safe mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
          {children}
        </article>
      </section>
    </main>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-display text-[28px] font-bold">{title}</h2>
      <div className="mt-4 grid gap-3 text-sm leading-relaxed text-ink-muted md:text-base">
        {children}
      </div>
    </section>
  );
}
