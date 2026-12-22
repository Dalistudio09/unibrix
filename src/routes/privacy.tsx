import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { contacts, pages, site } from "@/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: pages.privacy.seoTitle,
      description: pages.privacy.seoDescription,
      path: pages.privacy.path,
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      path="/privacy"
      title={pages.privacy.h1}
      intro={pages.privacy.intro}
    >
      <LegalSection title="Кто обрабатывает данные">
        <p>
          Сайт {site.url} принадлежит студии {site.name}. Мы делаем мобильные
          приложения, Telegram-боты и Mini App, сайты и интернет-магазины для
          бизнеса в Казахстане.
        </p>
        <p>
          По вопросам персональных данных пишите на контакты, указанные на
          сайте: Telegram {contacts.telegram.text}, WhatsApp{" "}
          {contacts.phone.text}, почта {contacts.email.text}.
        </p>
      </LegalSection>

      <LegalSection title="Какие данные собирает форма">
        <p>Форма заявки на сайте просит:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>имя;</li>
          <li>контакт: телефон, Telegram или WhatsApp;</li>
          <li>тип проекта и бюджет;</li>
          <li>сообщение о задаче — если вы его заполняете.</li>
        </ul>
        <p>
          Если вы пишете нам сами в Telegram, WhatsApp, Instagram или на почту,
          мы получаем те сведения, которые вы указываете в сообщении.
        </p>
      </LegalSection>

      <LegalSection title="Зачем нужны эти данные">
        <p>
          Данные из заявки используем, чтобы ответить на обращение и обсудить
          проект: уточнить задачу, назвать срок и ориентир по стоимости.
        </p>
        <p>Мы не продаём эти данные третьим лицам.</p>
      </LegalSection>

      <LegalSection title="Telegram, браузер и сервисы связи">
        <p>
          Заявка с формы уходит администратору в Telegram, чтобы мы могли её
          получить и ответить. Telegram обрабатывает сообщение по своим
          правилам.
        </p>
        <p>
          После успешной отправки копия заявки сохраняется в памяти браузера на
          этом устройстве (localStorage). Её можно удалить, очистив данные сайта
          в браузере.
        </p>
        <p>
          Если вы открываете Telegram, WhatsApp, Instagram или Mini App по
          ссылкам с сайта, дальше действуют правила этих сервисов.
        </p>
      </LegalSection>

      <LegalSection title="Cookie и аналитика">
        <p>
          Сайт может использовать файлы cookie и сервисы веб-аналитики, чтобы
          понимать, как открывают страницы. Такие инструменты обрабатывают
          технические сведения о визите: например, какая страница открыта и с
          какого устройства.
        </p>
        <p>
          Cookie можно ограничить или удалить в настройках браузера. Если
          аналитика на сайте не подключена, эти скрипты не загружаются.
        </p>
      </LegalSection>

      <LegalSection title="Как запросить удаление">
        <p>
          Чтобы удалить данные заявки, напишите нам через контакты на сайте и
          укажите имя и контакт, которые оставляли в форме.
        </p>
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

      <LegalSection title="Изменения">
        <p>
          Актуальная версия этой политики всегда на странице{" "}
          <Link to="/privacy" className="text-ink underline hover:text-brand">
            {site.domain}/privacy
          </Link>
          . Условия пользования сайтом — на странице{" "}
          <Link to="/terms" className="text-ink underline hover:text-brand">
            Условия использования
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
