# Unibrix.ai

Сайт студии [Unibrix](https://unibrix.ai): приложения, Telegram-боты и Mini App, сайты. Заявка уходит администратору в Telegram.

Это **сайт**, не Mini App и не репозиторий `unibrix-app`.

## Стек

- TanStack Start (React + Vite)
- Tailwind CSS v4
- TypeScript
- Nitro → Vercel Build Output API (`.vercel/output`)

## Vercel — существующий проект unibrix.ai

Новый проект **не создавать**. Код заливается в репозиторий, который уже привязан к домену `unibrix.ai`, затем Redeploy.

### Settings проекта

| Поле | Значение |
|------|----------|
| Framework Preset | **Other** |
| Root Directory | `.` |
| Build Command | `npm run build` |
| Output Directory | **пусто** — не заполнять. Nitro сам пишет `.vercel/output` |
| Install Command | `npm install` |
| Node.js | 22.x |

**Не менять:**

- Domain `unibrix.ai` и `www` в Vercel → Settings → Domains
- DNS у регистратора
- Production Branch текущего проекта

### Environment Variables

Только в Vercel → Settings → Environment Variables. В git не коммитить.

| Name | Зачем |
|------|--------|
| `TELEGRAM_BOT_TOKEN` | токен бота `@unibrixbot` |
| `ADMIN_TELEGRAM_ID` | куда слать заявки. Сейчас это `743736933`. Вместо него можно `TELEGRAM_CHAT_ID` |

После добавления переменных — Redeploy. Без токена или chat ID, а также если Telegram API не принял сообщение, форма показывает ошибку и не пишет «Заявка принята».

### Как выкатить

1. Заменить файлы в GitHub-репозитории **этого сайта**: [Dalistudio09/unibrix](https://github.com/Dalistudio09/unibrix). Не `unibrix-app`.
2. Vercel сам соберёт Production в уже существующем проекте.
3. Проверить `https://unibrix.ai/`, `/apps`, `/telegram`, `/websites`, `/portfolio`, `/contacts` и отправить тестовую заявку.

## Страницы

| Путь | Страница |
|------|----------|
| `/` | Главная |
| `/apps` | Мобильные приложения |
| `/telegram` | Боты и Mini App |
| `/websites` | Сайты и магазины |
| `/portfolio` | Портфолио |
| `/contacts` | Контакты и заявка |
| `/about` | О нас |
| `/privacy` | Политика конфиденциальности |
| `/terms` | Условия использования |

Тексты и цены — [`src/content.ts`](src/content.ts). Сейчас язык русский; тип локали в [`src/i18n.ts`](src/i18n.ts) рассчитан на казахский и английский позже.
