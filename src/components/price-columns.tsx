import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { formatFrom, prices, type Price } from "@/content";

const groups: { id: Price["group"]; label: string }[] = [
  { id: "telegram", label: "Telegram" },
  { id: "web", label: "Сайты" },
  { id: "app", label: "Приложения" },
];

export function PriceColumns() {
  const care = prices.find((item) => item.group === "care");

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-3">
        {groups.map((group) => {
          const items = prices.filter((item) => item.group === group.id);
          return (
            <article
              key={group.id}
              className="flex h-full flex-col rounded-2xl border border-line bg-paper-elevated p-5 shadow-[var(--shadow-border)] max-md:pr-16"
            >
              <h3 className="font-display text-2xl font-bold">{group.label}</h3>
              <ul className="mt-5 flex flex-1 flex-col">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 border-b border-line py-3 last:border-b-0"
                  >
                    <span className="min-w-0 text-sm leading-snug text-ink">{item.title}</span>
                    <span className="shrink-0 font-mono text-[13px] font-medium text-brand">
                      {formatFrom(item.from, item.monthly)}
                    </span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-5">
                <Link to="/" hash="zayavka">
                  Обсудить проект
                </Link>
              </Button>
            </article>
          );
        })}
      </div>
      {care ? (
        <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-line bg-paper-elevated px-5 py-4 sm:flex-row sm:items-center sm:justify-between max-md:pr-16">
          <span className="text-sm text-ink">{care.title}</span>
          <span className="shrink-0 font-mono text-[13px] font-medium text-brand">
            {formatFrom(care.from, care.monthly)}
          </span>
        </div>
      ) : null}
    </div>
  );
}
