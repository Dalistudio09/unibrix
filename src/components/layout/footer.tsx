import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/logo";
import {
  IconInstagram,
  IconMail,
  IconTelegram,
  IconWhatsApp,
} from "@/components/brand/social-icons";
import { contacts, footer, legalNav, nav } from "@/content";

const items = [
  { ...contacts.telegram, icon: IconTelegram },
  { ...contacts.phone, icon: IconWhatsApp },
  { ...contacts.email, icon: IconMail },
  { ...contacts.instagram, icon: IconInstagram },
];

export function Footer() {
  return (
    <footer className="border-t border-[#6B5B00] bg-navy">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo tone="on-dark" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">{footer.blurb}</p>
          <p className="mt-3 max-w-sm text-sm text-ink-muted">{footer.geo}</p>
        </div>
        <div className="lg:col-span-3">
          <p className="text-sm font-semibold text-ink">Разделы</p>
          <ul className="mt-3 space-y-1">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-flex min-h-10 items-center text-sm text-ink-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/about" className="inline-flex min-h-10 items-center text-sm text-ink-muted hover:text-ink">
                О нас
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-4">
          <p className="text-sm font-semibold text-ink">Контакты</p>
          <ul className="mt-3 space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-10 items-center gap-3 text-sm text-ink-muted hover:text-ink"
                >
                  <item.icon className="size-4 shrink-0 text-brand" />
                  <span className="truncate">{item.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-[13px] text-ink-subtle">{footer.rights}</p>
          <nav aria-label="Правовая информация">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {legalNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-10 items-center text-[13px] text-ink-subtle hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
