import { useState } from "react";
import { faq } from "@/content";
import { cn } from "@/lib/utils";

export function FaqList() {
  const [open, setOpen] = useState<Record<number, boolean>>({});

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper-elevated/80">
      {faq.items.map((item, index) => {
        const on = Boolean(open[index]);
        return (
          <div key={item.q} className="px-5 py-4 max-md:pr-16">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left font-medium"
              aria-expanded={on}
              onClick={() => setOpen((prev) => ({ ...prev, [index]: !prev[index] }))}
            >
              <span>{item.q}</span>
              <span className="font-mono text-lg text-brand" aria-hidden>
                {on ? "−" : "+"}
              </span>
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-200 ease-out",
                on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="pt-3 text-sm leading-relaxed text-ink-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
