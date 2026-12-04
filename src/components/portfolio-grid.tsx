import { useState } from "react";
import { portfolio, portfolioFilters, type ProductKind } from "@/content";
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
                  "min-h-11 rounded-full border px-4 text-sm font-medium",
                  on
                    ? "border-brand bg-brand text-on-brand"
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
        {items.map((item) => (
          <li key={item.slug} className="overflow-hidden rounded-2xl border border-line bg-paper-elevated">
            <img
              src={item.image}
              alt={item.alt}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">{item.kindLabel}</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-ink">{item.name}</h3>
              <p className="mt-1 text-sm text-ink-muted">{item.niche}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
