import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Globe,
  Headset,
  Megaphone,
  Play,
  Send,
  ShoppingCart,
  Smartphone,
  Store,
  Timer,
} from "lucide-react";
import { FaqList } from "@/components/faq-list";
import {
  IconInstagram,
  IconMail,
  IconTelegram,
  IconWhatsApp,
} from "@/components/brand/social-icons";
import { FaqJsonLd, OrganizationJsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { LiveDemo } from "@/components/live-demo";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { PriceColumns } from "@/components/price-columns";
import { ProcessTimeline } from "@/components/process-timeline";
import { Button } from "@/components/ui/button";
import {
  contacts,
  faq,
  formatFrom,
  hero,
  heroFacts,
  heroLines,
  priceNotes,
  prices,
  services,
  site,
  why,
} from "@/content";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: site.title,
      description: site.description,
      path: "/",
    }),
  component: Home,
});

const quickNav = [
  { href: "#prilozheniya", label: "Приложения" },
  { href: "#telegram", label: "Telegram" },
  { href: "#sajty", label: "Сайты" },
  { href: "#tipy-rabot", label: "Типы работ" },
  { href: "#ceny", label: "Цены" },
  { href: "#voprosy", label: "Вопросы" },
];

const whyIcons = [Timer, Store, Headset, Play];

const heroLineIcons = [Smartphone, Send, Globe, ShoppingCart, Megaphone];

const contactRow = [
  { ...contacts.telegram, icon: IconTelegram },
  { ...contacts.phone, icon: IconWhatsApp },
  { ...contacts.instagram, icon: IconInstagram },
  { ...contacts.email, icon: IconMail },
];

function serviceFrom(priceId: string) {
  const price = prices.find((item) => item.id === priceId);
  return price ? formatFrom(price.from) : "";
}

function Home() {
  return (
    <main>
      <OrganizationJsonLd />
      <FaqJsonLd />
      <link
        rel="preload"
        as="image"
        href="/backgrounds/bg-hero-desktop.webp"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/backgrounds/bg-hero-mobile.webp"
        media="(max-width: 767px)"
        fetchPriority="high"
      />

      <section id="hero" className="hero-bg relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,10,10,0.7)_0%,rgba(10,10,10,0)_55%)] md:block" />
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
        <div className="relative z-[1] mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-8 pb-8 md:grid md:flex-none md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-8 md:px-6 md:py-16">
          <div>
            <p className="font-mono text-[13px] font-medium text-brand">{site.domain}</p>
            <h1 className="mt-4 flex max-w-xl flex-col gap-2.5 md:max-w-none md:gap-3">
              {heroLines.map((line, index) => {
                const Icon = heroLineIcons[index] ?? Smartphone;
                return (
                  <span key={line} className="hero-line flex items-start gap-3" style={{ animationDelay: `${index * 70}ms` }}>
                    <span className="hero-mark" aria-hidden>
                      <Icon strokeWidth={1.75} />
                    </span>
                    <span className="hero-line-text">{line}</span>
                  </span>
                );
              })}
            </h1>
            <p className="mt-5 max-w-xl text-base text-ink-muted md:text-lg">{hero.subtitle}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/" hash="zayavka">
                  {hero.primaryCta}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={contacts.miniApp.href} target="_blank" rel="noreferrer">
                  {hero.secondaryCta}
                </a>
              </Button>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {heroFacts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-line bg-paper/80 px-3 py-1.5 font-mono text-[13px] text-ink"
                >
                  {fact}
                </li>
              ))}
            </ul>
            <nav aria-label="На странице" className="mt-4 hidden md:block">
              <ul className="flex flex-col">
                {quickNav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-8 items-center font-mono text-[13px] text-ink-muted hover:text-brand"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mt-2 flex min-h-0 flex-1 items-end justify-center md:mt-0 md:items-center">
            <div className="hero-float max-md:-mb-10">
              <img
                src="/hero-demo.webp"
                srcSet="/hero-demo-sm.webp 355w, /hero-demo.webp 710w"
                sizes="(min-width: 768px) 340px, 230px"
                alt="Mini App для салона красоты"
                width={710}
                height={1638}
                fetchPriority="high"
                className="device-cast h-auto w-[min(64vw,230px)] max-h-[48vh] object-contain md:w-[300px] md:max-h-[68vh]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="dock-safe mx-auto grid max-w-6xl gap-3 px-4 py-14 md:grid-cols-3 md:py-24">
          {services.map((item) => (
            <Link
              key={item.id}
              id={item.anchor}
              to={item.to}
              className={cn(
                "flex h-full min-h-48 scroll-mt-24 flex-col justify-between rounded-2xl border bg-paper-elevated p-5 shadow-[var(--shadow-border)] transition duration-200 hover:-translate-y-1 hover:border-[#6B5B00] hover:shadow-[var(--shadow-card-active)] max-md:pr-16",
                item.id === "telegram" ? "border-[#6B5B00] shadow-[var(--shadow-card-active)]" : "border-line",
              )}
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-display text-2xl font-bold leading-tight">{item.title}</span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#6B5B00] text-brand">
                  <ArrowUpRight className="size-5" />
                </span>
              </span>
              <span className="mt-6 block text-sm leading-relaxed text-ink-muted">{item.line}</span>
              <span className="mt-4 font-mono text-[13px] font-medium text-brand">{serviceFrom(item.priceId)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="stripe">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-24">
          <LiveDemo />
        </div>
      </section>

      <section id="tipy-rabot" className="band scroll-mt-24">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-24">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="display-h2">Типы работ</h2>
            <Link to="/portfolio" className="hidden text-sm font-semibold text-brand sm:inline">
              Все проекты
            </Link>
          </div>
          <PortfolioGrid showFilter={false} />
        </div>
      </section>

      <section className="stripe">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-24">
          <h2 className="display-h2 mb-10">Как идём к запуску</h2>
          <ProcessTimeline />
        </div>
      </section>

      <section id="ceny" className="band scroll-mt-24">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-24">
          <h2 className="display-h2 mb-8">Цены</h2>
          <PriceColumns />
          <ul className="mt-5 grid gap-1 text-sm text-ink-muted">
            {priceNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="stripe">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-24">
          <h2 className="display-h2 mb-8">Почему мы</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {why.map((item, index) => {
              const Icon = whyIcons[index] ?? Timer;
              return (
                <li key={item.title} className="h-full rounded-2xl border border-line bg-paper-elevated p-5 max-md:pr-16">
                  <Icon className="size-6 text-brand" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="voprosy" className="band scroll-mt-24">
        <div className="dock-safe mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-24">
          <h2 className="display-h2 mb-8">{faq.title}</h2>
          <FaqList />
        </div>
      </section>

      <section id="zayavka" className="stripe scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:px-6 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display-h2">Обсудить проект</h2>
            <p className="mt-4 text-ink-muted">Имя, контакт и бюджет. Ответим и назовём срок после короткого созвона.</p>
            <ul className="mt-8 hidden gap-3 lg:grid">
              {contactRow.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-3 text-sm text-ink hover:text-brand"
                  >
                    <span className="flex size-11 items-center justify-center rounded-full border border-[#6B5B00] bg-paper-elevated text-brand">
                      <item.icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[13px] text-ink-muted">{item.label}</span>
                      <span className="font-medium">{item.text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <LeadForm />
        </div>
      </section>
    </main>
  );
}
