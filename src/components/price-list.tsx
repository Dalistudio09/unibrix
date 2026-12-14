import { formatFrom, prices, type Price } from "@/content";

export function PriceList({ ids }: { ids?: string[] }) {
  const items = ids
    ? ids
        .map((id) => prices.find((p) => p.id === id))
        .filter((p): p is Price => Boolean(p))
    : prices;

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex min-w-0 items-start justify-between gap-4 rounded-2xl border border-line bg-paper-elevated p-4 max-md:pr-16"
        >
          <span className="min-w-0 text-sm leading-snug text-ink">{item.title}</span>
          <span className="shrink-0 font-mono text-[13px] font-medium text-brand">
            {formatFrom(item.from, item.monthly)}
          </span>
        </li>
      ))}
    </ul>
  );
}
