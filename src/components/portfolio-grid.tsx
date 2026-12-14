import { useState } from "react";
import { contacts, portfolio, portfolioFilters, type ProductKind } from "@/content";
import { cn } from "@/lib/utils";

export function PortfolioGrid({ showFilter = true }: { showFilter?: boolean }) {
  const [filter, setFilter] = useState<"all" | ProductKind>("all");
  const items = portfolio.filter((item) => filter === "all" || item.kind === filter);

  return (
    <div>
      {showFilter ? (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Тип продукта">
          {portfolioFilters.map((item) => {
            const on = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-sm font-medium transition-[background-color,border-color,color,box-shadow] duration-150",
                  on
                    ? "border-[#6B5B00] bg-brand text-on-brand shadow-[var(--shadow-card-active)]"
                    : "border-line text-ink-muted hover:border-line-strong hover:text-ink",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}
      <ul className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", showFilter && "mt-8")}>
        {items.map((item) => {
          const className =
            "group block overflow-hidden rounded-2xl border border-line bg-[#121212] transition-[border-color,box-shadow] duration-200 hover:border-[#6B5B00] hover:shadow-[var(--shadow-card-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
          const body = (
            <>
              <img
                src={item.image}
                alt={item.alt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full bg-[#121212] object-cover transition-transform duration-200 group-hover:-translate-y-2"
              />
              <div className="bg-paper-elevated p-4 max-md:pr-16">
                <p className="font-mono text-[13px] text-brand">{item.kindLabel}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{item.title}</h3>
              </div>
            </>
          );
          return (
            <li key={item.slug}>
              {item.kind === "telegram" ? (
                <a href={contacts.miniApp.href} target="_blank" rel="noreferrer" className={className}>
                  {body}
                </a>
              ) : (
                <article className={className}>{body}</article>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
