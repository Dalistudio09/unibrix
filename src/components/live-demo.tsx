import { Button } from "@/components/ui/button";
import { contacts, liveDemo } from "@/content";

export function LiveDemo() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#121212] shadow-[var(--shadow-border)]">
      <div className="grid lg:grid-cols-2">
        <div className="relative h-[280px] overflow-hidden sm:h-[360px] lg:h-[440px]">
          <img
            src="/hero-demo.webp"
            alt="Mini App для салона красоты"
            width={900}
            height={1200}
            className="absolute top-0 left-1/2 h-[132%] w-[min(calc(100%-48px),380px)] -translate-x-1/2 object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10 max-md:pr-16">
          <h2 className="display-h2">{liveDemo.title}</h2>
          <p className="mt-4 max-w-md text-base text-ink-muted">{liveDemo.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button asChild size="lg">
              <a href={contacts.miniApp.href} target="_blank" rel="noreferrer">
                {liveDemo.cta}
              </a>
            </Button>
            <img
              src="/qr-miniapp.svg"
              alt=""
              width={112}
              height={112}
              className="hidden size-28 rounded-md bg-white p-1.5 md:block"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
