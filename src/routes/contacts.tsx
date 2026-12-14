import { createFileRoute } from "@tanstack/react-router";
import {
  IconInstagram,
  IconMail,
  IconTelegram,
  IconWhatsApp,
} from "@/components/brand/social-icons";
import { LeadForm } from "@/components/lead-form";
import { contacts, pages } from "@/content";
import { pageHead } from "@/lib/seo";

const rows = [
  { ...contacts.telegram, icon: IconTelegram },
  { ...contacts.phone, icon: IconWhatsApp },
  { ...contacts.email, icon: IconMail },
  { ...contacts.instagram, icon: IconInstagram },
];

export const Route = createFileRoute("/contacts")({
  head: () =>
    pageHead({
      title: pages.contacts.seoTitle,
      description: pages.contacts.seoDescription,
      path: pages.contacts.path,
    }),
  component: ContactsPage,
});

function ContactsPage() {
  return (
    <main>
      <section id="hero" className="band">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
        <div>
          <h1 className="display-h1">{pages.contacts.h1}</h1>
          <p className="mt-5 text-lg text-ink-muted">{pages.contacts.intro}</p>
          <ul className="mt-8 grid gap-3">
            {rows.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-line bg-paper-elevated px-4 py-4 hover:border-brand"
                >
                  <item.icon className="size-5 text-brand" />
                  <span>
                    <span className="block text-[13px] text-ink-muted">{item.label}</span>
                    <span className="font-medium">{item.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div id="zayavka" className="scroll-mt-24">
          <h2 className="mb-4 font-display text-[30px] font-bold">Заявка</h2>
          <LeadForm />
        </div>
        </div>
      </section>
    </main>
  );
}
