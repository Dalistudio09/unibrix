import { useState } from "react";
import { contacts, portfolio, portfolioFilters, type ProductKind } from "@/content";
import { cn } from "@/lib/utils";

type Work = (typeof portfolio)[number];

function srcSet(item: Work) {
  return `${item.imageSm} ${Math.round(item.width / 2)}w, ${item.image} ${item.width}w`;
}

function WorkMedia({ item }: { item: Work }) {
  const common = {
    src: item.image,
    srcSet: srcSet(item),
    alt: item.alt,
    width: item.width,
    height: item.height,
    loading: "lazy" as const,
    decoding: "async" as const,
  };

  if (item.media === "cutout") {
    return (
      <div className="relative h-[300px] overflow-hidden sm:h-[360px]">
        <img
          {...common}
          sizes="(min-width: 1024px) 380px, 92vw"
          className="device-cast absolute top-6 left-1/2 w-[108%] max-w-none -translate-x-1/2 transition-transform duration-300 group-hover:-translate-y-1.5"
        />
      </div>
    );
  }

  if (item.media === "cover") {
    return (
      <div className="relative aspect-[16/10] overflow-hidden bg-[#161616]">
        <img
          {...common}
          sizes="(min-width: 1024px) 380px, 92vw"
          className="h-full w-full object-cover object-[center_40%] transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(22,22,22,0)_42%,#161616_100%)]" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[3/4] overflow-hidden">
      <img
        {...common}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
        className="h-full w-full object-cover object-[center_42%] transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(22,22,22,0)_0%,#161616_100%)]" />
    </div>
  );
}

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
            "group block overflow-hidden rounded-2xl border border-line bg-[#161616] transition-[border-color,box-shadow] duration-200 hover:border-[#6B5B00] hover:shadow-[var(--shadow-card-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
          const body = (
            <>
              <WorkMedia item={item} />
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
