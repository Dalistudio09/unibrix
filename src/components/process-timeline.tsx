import { process } from "@/content";

export function ProcessTimeline() {
  return (
    <ol className="relative grid gap-8 md:grid-cols-6 md:gap-4">
      <div
        className="absolute top-5 right-[8%] left-[8%] hidden h-px bg-[#6B5B00] md:block"
        aria-hidden
      />
      <div className="absolute top-5 bottom-5 left-5 w-px bg-[#6B5B00] md:hidden" aria-hidden />
      {process.map((step, index) => (
        <li key={step.title} className="relative">
          <div className="flex gap-4 md:flex-col">
            <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-brand bg-navy font-mono text-[13px] font-medium text-brand">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="max-md:pr-12">
              <h3 className="font-display text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
