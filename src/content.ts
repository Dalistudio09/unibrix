import type { Locale } from "@/i18n";

export const locale: Locale = "ru";

export const site = {
  name: "Unibrix",
  domain: "unibrix.ai",
  url: "https://www.unibrix.ai",
  title: "Unibrix — приложения, Telegram-боты и сайты для бизнеса",
  description:
    "Студия цифровых решений для малого и среднего бизнеса. Мобильные приложения, Telegram-боты и Mini App, сайты. Алматы, Астана и удалённо. Запуск от 7 дней.",
  locale: "ru_KZ",
  ogImage: "/og.jpg",
};

export const contacts = {
  telegram: {
    label: "Telegram",
    href: "https://t.me/unibrix",
    text: "@unibrix",
  },
  telegramBot: {
    label: "Бот",
    href: "https://t.me/unibrixbot",
    text: "@unibrixbot",
  },
  miniApp: {
    label: "Mini App",
    href: "https://t.me/unibrixbot/app",
    text: "Unibrix Mini App",
  },
  email: {
    label: "Email",
    href: "mailto:unibrix.ai@gmail.com",
    text: "unibrix.ai@gmail.com",
  },
  phone: {
    label: "WhatsApp",
    href: "https://wa.me/77787152517",
    text: "+7 778 715 25 17",
  },
  instagram: {
    label: "Instagram",
    href: "https://www.instagram.com/unibrix.ai",
    text: "@unibrix.ai",
  },
};

export const nav = [
  { label: "Приложения", to: "/apps" as const },
  { label: "Telegram", to: "/telegram" as const },
  { label: "Сайты", to: "/websites" as const },
  { label: "Типы работ", to: "/portfolio" as const },
  { label: "Контакты", to: "/contacts" as const },
];

export const heroLines = [
  "Приложения Play Market / App Store",
  "Telegram боты и mini app",
  "Сайты личного бренда и компании",
  "Интернет магазин со связкой 1С",
  "Настройка рекламной кампании",
] as const;

export const hero = {
  title: heroLines.join(". "),
  subtitle: "Запуск от 7 дней. Найдём решение под ваш бюджет и задачи.",
  primaryCta: "Обсудить проект",
  secondaryCta: "Попробовать демо",
};

export const heroFacts = [
  "от 7 дней",
  "Оплата этапами",
  "Работаем по всему Казахстану",
];

export const services = [
  {
    id: "apps",
    to: "/apps" as const,
    anchor: "prilozheniya",
    title: "Мобильные приложения",
    line: "Android и iOS: запись, доставка, лояльность и внутренние сервисы.",
    priceId: "app",
  },
  {
    id: "telegram",
    to: "/telegram" as const,
    anchor: "telegram",
    title: "Telegram-боты и Mini App",
    line: "Запись, магазин, анкета и аренда — клиент остаётся в Telegram.",
    priceId: "bot-faq",
  },
  {
    id: "websites",
    to: "/websites" as const,
    anchor: "sajty",
    title: "Сайты и интернет-магазины",
    line: "Лендинг, корпоративный сайт или витрина с заказом.",
    priceId: "landing",
  },
];

export const liveDemo = {
  title: "Живое демо",
  body: "Откройте Unibrix Mini App в Telegram и попробуйте готовые решения: запись, магазин, анкета, аренда.",
  cta: "Открыть Mini App",
};

export type ProductKind = "apps" | "telegram" | "sites";

export const portfolioFilters: { id: "all" | ProductKind; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "apps", label: "Приложения" },
  { id: "telegram", label: "Telegram" },
  { id: "sites", label: "Сайты" },
];

export const portfolio = [
  {
    slug: "salon-mini-app",
    title: "Mini App для салона красоты",
    kind: "telegram" as const,
    kindLabel: "Telegram Mini App",
    image: "/demos/lumi.webp",
    imageSm: "/demos/lumi-sm.webp",
    width: 1728,
    height: 2304,
    media: "scene" as const,
    alt: "Mini App для салона красоты",
  },
  {
    slug: "booking-bot",
    title: "Бот записи",
    kind: "telegram" as const,
    kindLabel: "Telegram-бот",
    image: "/demos/forge.webp",
    imageSm: "/demos/forge-sm.webp",
    width: 1728,
    height: 2304,
    media: "scene" as const,
    alt: "Бот записи",
  },
  {
    slug: "telegram-shop",
    title: "Магазин в Telegram",
    kind: "telegram" as const,
    kindLabel: "Магазин в Telegram",
    image: "/demos/bloom.webp",
    imageSm: "/demos/bloom-sm.webp",
    width: 1728,
    height: 2304,
    media: "scene" as const,
    alt: "Магазин в Telegram",
  },
  {
    slug: "rent",
    title: "Аренда квартир и офисов в Telegram",
    kind: "telegram" as const,
    kindLabel: "Telegram Mini App",
    image: "/demos/riel.webp",
    imageSm: "/demos/riel-sm.webp",
    width: 1728,
    height: 2304,
    media: "scene" as const,
    alt: "Аренда квартир и офисов в Telegram",
  },
  {
    slug: "delivery",
    title: "Приложение доставки",
    kind: "apps" as const,
    kindLabel: "Приложение iOS и Android",
    image: "/portfolio/nova.webp",
    imageSm: "/portfolio/nova-sm.webp",
    width: 1468,
    height: 1394,
    media: "cutout" as const,
    alt: "Приложение доставки",
  },
  {
    slug: "corporate",
    title: "Корпоративный сайт",
    kind: "sites" as const,
    kindLabel: "Корпоративный сайт",
    image: "/portfolio/atelier.webp",
    imageSm: "/portfolio/atelier-sm.webp",
    width: 2304,
    height: 1728,
    media: "cover" as const,
    alt: "Корпоративный сайт",
  },
];

export const process = [
  { title: "Заявка", body: "Пишете задачу и бюджет. Отвечаем в тот же день." },
  { title: "Созвон и оценка", body: "Короткий разговор: что нужно клиенту и что не нужно." },
  { title: "Прототип", body: "Экраны и сценарий до разработки, чтобы не гадать." },
  { title: "Разработка", body: "Собираем продукт этапами. Видите прогресс, не отчёт." },
  { title: "Запуск", body: "Публикуем, подключаем оплату и обучаем команду." },
  { title: "Поддержка", body: "Правки, новые сценарии и сопровождение после запуска." },
];

export type Price = {
  id: string;
  title: string;
  from: number;
  monthly?: boolean;
  group: "telegram" | "web" | "app" | "care";
};

export const prices: Price[] = [
  { id: "bot-faq", title: "Telegram-бот (заявки, ответы на вопросы)", from: 40000, group: "telegram" },
  { id: "bot-crm", title: "Telegram-бот с записью и CRM", from: 80000, group: "telegram" },
  { id: "bot-shop", title: "Telegram-бот с оплатой или магазином", from: 120000, group: "telegram" },
  { id: "miniapp", title: "Telegram Mini App", from: 200000, group: "telegram" },
  { id: "landing", title: "Лендинг", from: 70000, group: "web" },
  { id: "corporate", title: "Корпоративный сайт", from: 150000, group: "web" },
  { id: "shop", title: "Интернет-магазин", from: 200000, group: "web" },
  { id: "app", title: "Мобильное приложение iOS + Android", from: 400000, group: "app" },
  { id: "app-pay", title: "Приложение с оплатой и админкой", from: 700000, group: "app" },
  { id: "care", title: "Поддержка и сопровождение", from: 10000, monthly: true, group: "care" },
];

export const priceNotes = [
  "Точную стоимость считаем после короткого созвона",
  "Оплата этапами",
];

export function formatFrom(amount: number, monthly = false): string {
  const n = new Intl.NumberFormat("ru-RU").format(amount);
  return monthly ? `от ${n} ₸ в месяц` : `от ${n} ₸`;
}

export const why = [
  { title: "Быстрый запуск", body: "Первый рабочий контур — от 7 дней, не квартал согласований." },
  { title: "Работаем с малым бизнесом", body: "Говорим на языке салона, магазина и сервиса, не корпорации." },
  { title: "Поддержка после запуска", body: "Не исчезаем в день сдачи. Сопровождение — отдельный понятный формат." },
  { title: "Живые демо до оплаты", body: "Mini App можно открыть и пройти сценарий до договора." },
];

export const faq = {
  title: "Частые вопросы",
  items: [
    {
      q: "Какие сроки?",
      a: "Простой бот или лендинг — от 7 дней. Mini App, магазин и приложение зависят от сценария: срок называем после созвона, не «когда-нибудь».",
    },
    {
      q: "Как устроена оплата?",
      a: "Оплата этапами: старт, прототип, разработка, запуск. Не просим всю сумму вперёд.",
    },
    {
      q: "Кто владеет кодом?",
      a: "После оплаты этапа код и доступы — ваши. Мы не держим продукт в заложниках.",
    },
    {
      q: "Есть поддержка после запуска?",
      a: "Да. Сопровождение — от 10 000 ₸ в месяц: правки, мониторинг и небольшие доработки.",
    },
    {
      q: "Чем Telegram лучше WhatsApp для записи?",
      a: "WhatsApp остаётся перепиской. В Telegram клиент сам выбирает слот, видит статус и получает напоминание — без администратора в каждом чате. Mini App открывается внутри мессенджера, отдельное приложение ставить не нужно.",
    },
  ],
};

export const lead = {
  title: "Обсудить проект",
  body: "Имя, контакт и задача. Ответим в Telegram или WhatsApp.",
  success: "Заявка принята",
  submit: "Отправить",
  sending: "Отправка…",
  consent:
    "Нажимая кнопку, вы соглашаетесь с Политикой конфиденциальности и Условиями использования.",
  fail: "Не удалось отправить. Напишите в Telegram",
  fields: {
    name: { label: "Имя", placeholder: "Как к вам обращаться" },
    contact: { label: "Телефон или Telegram", placeholder: "+7 … или @username" },
    project: { label: "Тип проекта" },
    budget: { label: "Бюджет" },
    comment: { label: "Комментарий", placeholder: "Что нужно запустить и как сейчас принимаете клиентов" },
  },
  errors: {
    name: "Укажите имя",
    contact: "Укажите телефон или Telegram",
    project: "Выберите тип проекта",
    budget: "Выберите бюджет",
  },
};

export const projectTypes = [
  "Мобильное приложение",
  "Telegram-бот",
  "Telegram Mini App",
  "Сайт",
  "Интернет-магазин",
  "Пока не уверен",
];

export const budgets = [
  "до 100 тыс ₸",
  "100–300 тыс ₸",
  "300–700 тыс ₸",
  "больше 700 тыс ₸",
];

export const pages = {
  apps: {
    path: "/apps",
    seoTitle: "Мобильные приложения iOS и Android для бизнеса | Unibrix",
    seoDescription:
      "Приложения для записи, доставки, лояльности и внутренних сервисов. От 400 000 ₸. Запуск под задачу малого бизнеса.",
    h1: "Мобильные приложения для Android и iOS",
    intro:
      "Когда клиенту нужен свой экран: запись, доставка, бонусы или кабинет сотрудника. Делаем оба магазина приложений, не «только Android потом».",
    includesTitle: "Что входит",
    includes: [
      "Запись к мастеру или на услугу",
      "Доставка и статусы заказа",
      "Программа лояльности",
      "Внутренние сервисы для команды",
    ],
    stepsTitle: "Этапы",
    priceIds: ["app", "app-pay"],
  },
  telegram: {
    path: "/telegram",
    seoTitle: "Telegram-боты и Mini App для бизнеса | Unibrix",
    seoDescription:
      "Запись, магазин, анкеты и аренда в Telegram. Бот от 40 000 ₸, Mini App от 200 000 ₸. Живое демо до оплаты.",
    h1: "Telegram-боты и Mini App",
    intro:
      "Клиент не ставит новое приложение. Он пишет боту или открывает Mini App: запись, витрина, анкета или объекты аренды.",
    includesTitle: "Сценарии",
    includes: ["Запись", "Магазин", "Анкеты и CRM", "Аренда"],
    stepsTitle: "Как идём",
    priceIds: ["bot-faq", "bot-crm", "bot-shop", "miniapp"],
  },
  websites: {
    path: "/websites",
    seoTitle: "Сайты и интернет-магазины для бизнеса | Unibrix",
    seoDescription:
      "Лендинг от 70 000 ₸, корпоративный сайт от 150 000 ₸, интернет-магазин от 200 000 ₸. Алматы, Астана, удалённо.",
    h1: "Сайты и интернет-магазины",
    intro:
      "Страница, которая объясняет услугу, или магазин, где заказ не теряется в директ. Без конструктора «на коленке» и без годового проекта.",
    includesTitle: "Что входит",
    includes: [
      "Лендинг под одну услугу",
      "Корпоративный сайт с разделами",
      "Интернет-магазин: каталог, корзина, заказ",
    ],
    stepsTitle: "Этапы",
    priceIds: ["landing", "corporate", "shop"],
  },
  portfolio: {
    path: "/portfolio",
    seoTitle: "Типы работ Unibrix — приложения, боты и сайты",
    seoDescription:
      "Примеры продуктов для салонов, магазинов, доставки и аренды. Фильтр по типу: приложения, Telegram, сайты.",
    h1: "Типы работ",
  },
  contacts: {
    path: "/contacts",
    seoTitle: "Контакты Unibrix — Алматы, Астана, удалённо",
    seoDescription:
      "Telegram @unibrix, WhatsApp +7 778 715 25 17, unibrix.ai@gmail.com, Instagram @unibrix.ai. Заявка на проект.",
    h1: "Контакты",
    intro: "Казахстан: Алматы и Астана. Работаем и удалённо.",
  },
  about: {
    path: "/about",
    seoTitle: "О нас — Unibrix, цифровые решения для бизнеса в Казахстане",
    seoDescription:
      "Unibrix делает мобильные приложения, Telegram-боты и Mini App, сайты и интернет-магазины. Алматы, Астана и удалённо.",
    h1: "О нас",
    intro:
      "Студия цифровых решений для малого и среднего бизнеса. Мобильные приложения, Telegram-боты и Mini App, сайты. Алматы, Астана и удалённо.",
  },
  privacy: {
    path: "/privacy",
    seoTitle: "Политика конфиденциальности | Unibrix",
    seoDescription:
      "Какие данные собирает форма заявки на unibrix.ai, зачем они нужны и как запросить удаление через контакты сайта.",
    h1: "Политика конфиденциальности",
    intro:
      "Как сайт Unibrix обрабатывает данные из заявки и переписки. Без продажи третьим лицам.",
  },
  terms: {
    path: "/terms",
    seoTitle: "Условия использования | Unibrix",
    seoDescription:
      "Условия использования сайта unibrix.ai: информационный характер страниц, ориентировочные цены «от» и фиксация условий до начала работ.",
    h1: "Условия использования",
    intro:
      "Правила пользования сайтом unibrix.ai. Цены на страницах — ориентир, окончательные условия согласуем до начала работ.",
  },
};

export const legalNav = [
  { label: "О нас", to: "/about" as const },
  { label: "Конфиденциальность", to: "/privacy" as const },
  { label: "Условия", to: "/terms" as const },
];

export const footer = {
  blurb:
    "Студия цифровых решений для малого и среднего бизнеса. От идеи до запуска и поддержки.",
  geo: "Казахстан. Алматы, Астана — и удалённо.",
  rights: "© 2026 Unibrix",
};

/** Empty until IDs are set in this file. Scripts render only when filled. */
export const analytics = {
  gaId: "",
  metrikaId: "",
};
