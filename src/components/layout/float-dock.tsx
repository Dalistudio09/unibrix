import { IconTelegram, IconWhatsApp } from "@/components/brand/social-icons";
import { contacts } from "@/content";

const btn =
  "flex size-12 items-center justify-center rounded-full bg-brand text-on-brand shadow-[var(--shadow-brand)] hover:bg-brand-deep";

export function FloatDock() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
      <a className={btn} href={contacts.telegram.href} target="_blank" rel="noreferrer" aria-label="Telegram">
        <IconTelegram className="size-5" />
      </a>
      <a className={btn} href={contacts.phone.href} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <IconWhatsApp className="size-5" />
      </a>
    </div>
  );
}
