import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { contacts, pages, site } from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: pages.terms.seoTitle,
      description: pages.terms.seoDescription,
      path: pages.terms.path,
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage path="/terms" title={pages.terms.h1} intro={pages.terms.intro}>
      <LegalSection title="О сайте">
        <p>
          Сайт {site.url} рассказывает об услугах студии {site.name}: мобильные
          приложения, Telegram-боты и Mini App, сайты и интернет-магазины для
          бизнеса в Казахстане.
        </p>
        <p>
          Пользуясь сайтом, вы соглашаетесь с этими условиями и с{" "}
          <Link to="/privacy" className="text-ink underline hover:text-brand">
            Политикой конфиденциальности
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Информационный характер">
        <p>
          Тексты, примеры работ и описания услуг на сайте носят информационный
          характер. Они помогают понять, чем занимается Unibrix, и не заменяют
          договорённость по конкретному проекту.
        </p>
        <p>
          Отправка заявки или сообщение в Telegram, WhatsApp, Instagram или на
          почту сами по себе не начинают работы и не фиксируют стоимость.
        </p>
      </LegalSection>

      <LegalSection title="Цены и сроки">
        <p>
          Цены на сайте указаны в формате «от … ₸». Это ориентировочная
          стоимость. Окончательные условия, объём работ и сроки фиксируются
          индивидуально до начала работ.
        </p>
        <p>
          Точную стоимость считаем после короткого созвона. Оплата этапами.
          Простой бот или лендинг — от 7 дней; для Mini App, магазина и
          приложения срок называем после созвона.
        </p>
      </LegalSection>

      <LegalSection title="Содержание сайта">
        <p>
          Тексты, изображения, логотип и оформление сайта принадлежат{" "}
          {site.name}, если рядом не указано иное. Копировать материалы сайта
          для своих целей без согласия нельзя.
        </p>
        <p>
          По проекту заказчика: после оплаты этапа код и доступы — ваши. Мы не
          держим продукт в заложниках.
        </p>
      </LegalSection>

      <LegalSection title="Ссылки на другие сервисы">
        <p>
          На сайте есть ссылки на Telegram, WhatsApp, Instagram и Unibrix Mini
          App. Эти сервисы работают по своим правилам.
        </p>
      </LegalSection>

      <LegalSection title="Контакты">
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
        </ul>
        <p>
          Страница контактов:{" "}
          <Link to="/contacts" className="text-ink underline hover:text-brand">
            {site.domain}/contacts
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
