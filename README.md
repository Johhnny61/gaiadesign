# Gaia Design

Премиальный лендинг швейной фабрики Gaia Design. React + TypeScript + Tailwind CSS + Framer Motion.

## Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Скопировать и заполнить переменные окружения
cp .env.example .env

# 3. Запустить фронтенд + API-сервер
npm run dev
```

- Фронтенд: http://localhost:5173
- API-сервер: http://localhost:3001

## Настройка Telegram-бота

1. Создайте бота через [@BotFather](https://t.me/BotFather) и получите токен.
2. Узнайте `chat_id` (личный чат или группа), куда будут приходить заявки.
3. Укажите в `.env`:

```env
TELEGRAM_BOT_TOKEN=123456:ABC-DEF...
TELEGRAM_CHAT_ID=-1001234567890
```

Токен хранится только на сервере и **не попадает** во фронтенд.

## Переменные окружения

Весь контент сайта настраивается через `.env`. Шаблон — в `.env.example`.

| Группа | Переменные |
|--------|-----------|
| Сервер | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `PORT` |
| Мета | `VITE_SITE_TITLE`, `VITE_SITE_DESCRIPTION`, `VITE_BRAND_NAME` |
| Секции | `VITE_HERO_*`, `VITE_ABOUT_*`, `VITE_CATALOG_*`, `VITE_FORM_*`, `VITE_PROCESS_*`, `VITE_FOOTER_*`, `VITE_NAV_*` |
| JSON-массивы | `VITE_CATALOG_SLIDES`, `VITE_PROCESS_STEPS`, `VITE_NAV_ITEMS`, `VITE_FORM_CONTACT_METHODS` |

После изменения `VITE_*` переменных перезапустите dev-сервер.

## Продакшен

```bash
npm run build
npm start
```

Сервер раздаёт статику из `dist/` и обрабатывает `POST /api/orders`.

## Особенности

- **Lenis** — плавный «тягучий» скролл (luxury web standard)
- **Framer Motion** — `useScroll` + `useTransform` для кинематографичного входа секций (scale 1.05→1, opacity fade)
- **Easing** — `cubic-bezier(0.22, 1, 0.36, 1)` на всех анимациях

## Стек

- React 19, TypeScript, Vite
- Tailwind CSS 4
- Framer Motion + Lenis
- React Hook Form + Zod
- Express + Multer (API)
- Telegram Bot API
