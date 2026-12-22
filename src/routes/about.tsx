import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { Button } from "@/components/ui/button";
import { contacts, pages, process, services, why } from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: pages.about.seoTitle,
      description: pages.about.seoDescription,
      path: pages.about.path,
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <LegalPage path="/about" title={pages.about.h1} intro={pages.about.intro}>
      <LegalSection title="Что делаем">
        <p>
          Unibrix собирает цифровые продукты для малого и среднего бизнеса в
          Казахстане: сайты, Telegram-боты и Mini App, мобильные приложения.
        </p>
        <ul className="grid gap-3">
          {services.map((item) => (
            <li key={item.id}>
              <Link
                to={item.to}
                className="font-medium text-ink hover:text-brand"
              >
                {item.title}
              </Link>
              <span> — {item.line}</span>
            </li>
          ))}
        </ul>
        <p>
          На главной также указаны интернет-магазин со связкой 1С и настройка
          рекламной кампании. Состав работ называем после короткого разговора о
          задаче.
        </p>
      </LegalSection>

      <LegalSection title="Как устроена работа">
        <ol className="grid gap-2">
          {process.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-3 rounded-2xl border border-line bg-paper-elevated/70 px-4 py-3"
            >
              <span className="font-mono text-[13px] font-medium text-brand">
                0{index + 1}
              </span>
              <span>
                <span className="font-medium text-ink">{step.title}.</span>{" "}
                {step.body}
              </span>
            </li>
          ))}
        </ol>
      </LegalSection>

      <LegalSection title="Как работаем с заказчиком">
        <ul className="grid gap-3">
          {why.map((item) => (
            <li key={item.title}>
              <span className="font-medium text-ink">{item.title}.</span>{" "}
              {item.body}
            </li>
          ))}
        </ul>
        <p>
          Точную стоимость считаем после короткого созвона. Оплата этапами.
          После оплаты этапа код и доступы — ваши.
        </p>
      </LegalSection>

      <LegalSection title="Где нас найти">
        <p>Казахстан: Алматы и Астана. Работаем и удалённо.</p>
        <ul className="grid gap-2">
          <li>
            Telegram:{" "}
            <a
              href={contacts.telegram.href}
              target="_blank"
              rel="noreferrer"
              className="text-ink underline hover:text-brand"
            >
              {contacts.telegram.text}
            </a>
          </li>
          <li>
            WhatsApp:{" "}
            <a
              href={contacts.phone.href}
              target="_blank"
              rel="noreferrer"
              className="text-ink underline hover:text-brand"
            >
              {contacts.phone.text}
            </a>
          </li>
          <li>
            Email:{" "}
            <a
              href={contacts.email.href}
              className="text-ink underline hover:text-brand"
            >
              {contacts.email.text}
            </a>
          </li>
          <li>
            Instagram:{" "}
            <a
              href={contacts.instagram.href}
              target="_blank"
              rel="noreferrer"
              className="text-ink underline hover:text-brand"
            >
              {contacts.instagram.text}
            </a>
          </li>
        </ul>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link to="/contacts">Контакты и заявка</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/" hash="zayavka">
              Обсудить проект
            </Link>
          </Button>
        </div>
      </LegalSection>
    </LegalPage>
  );
}
