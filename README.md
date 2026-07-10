# Йога на крыше — премиум-сайт стартапа

Современный full-stack сайт студии йоги в Москве на **Next.js 15 (App Router)** +
**TypeScript** + **Tailwind CSS** + **shadcn-style UI** + **Framer Motion**
+ **Zod** + **react-hook-form**.

> Концепция сайта — спокойствие, тишина, премиальный wellness-дизайн. Купол
> на крыше в центре Москвы. Тон: мягкий, профессиональный, без агрессивной
> эзотерики и политики.

---

## 📁 Структура

```
src/
├── app/
│   ├── layout.tsx                # Корневой layout (шрифты, метаданные, Navbar/Footer)
│   ├── page.tsx                  # Главная (Hero + 5 секций)
│   ├── globals.css               # Tailwind layers + дизайн-токены
│   ├── about/                    # О проекте
│   ├── schedule/                 # Расписание
│   ├── pricing/                  # Тарифы и курсы
│   ├── reviews/                  # Отзывы (с санитизацией DOMPurify)
│   ├── contact/                  # Форма обратной связи
│   │   ├── ContactForm.tsx       # Клиентский компонент (RHF + Zod + Server Action)
│   │   └── actions.ts            # Server Action (Zod + rate-limit + sanitize)
│   ├── auth/                     # Авторизация (login/signup)
│   │   ├── layout.tsx
│   │   ├── actions.ts            # Mock-аутентификация + httpOnly cookie
│   │   ├── login/{page,LoginForm}.tsx
│   │   └── signup/{page,SignupForm}.tsx
│   ├── account/                  # Личный кабинет студента
│   │   ├── layout.tsx            # Требует сессию, иначе redirect
│   │   ├── AccountSidebar.tsx
│   │   ├── page.tsx              # Дашборд
│   │   ├── courses/page.tsx
│   │   ├── payments/page.tsx
│   │   └── schedule/page.tsx
│   └── admin/                    # Админ-панель (роль: admin)
│       ├── layout.tsx            # Проверяет role=admin
│       ├── AdminSidebar.tsx
│       ├── page.tsx              # Обзор студии
│       ├── schedule/page.tsx     # Управление занятиями
│       ├── content/page.tsx      # Редактирование текстов
│       ├── users/page.tsx
│       ├── tariffs/page.tsx
│       ├── stats/page.tsx
│       └── log/page.tsx          # Audit-log
├── components/
│   ├── ui/                       # shadcn-style примитивы (Button, Card, Input…)
│   ├── shared/                   # Navbar, Footer
│   └── home/                     # Секции главной
├── lib/
│   ├── utils.ts                  # cn() + format helpers
│   ├── sanitize.ts               # DOMPurify SSR-safe
│   ├── validation.ts             # Zod-схемы для всех форм
│   ├── rate-limit.ts             # In-memory rate-limit по IP
│   └── mock-data.ts              # Курсы, тарифы, расписание, отзывы
└── types/
    └── index.ts                  # Доменные типы
```

## 🚀 Быстрый старт

```bash
cd "D:\site portfolio"

# 1. Установить зависимости
npm install

# 2. Создать .env (см. .env.example)
cp .env.example .env.local

# 3. Запустить в режиме разработки
npm run dev
# откройте http://localhost:3000

# 4. Сборка и запуск в продакшене
npm run build
npm run start
```

После запуска доступны:

- 🏠 `/` — главная с Hero и пятью секциями
- 🧘 `/about`, `/schedule`, `/pricing`, `/reviews`, `/contact` — публичные страницы
- 🔐 `/auth/login`, `/auth/signup` — авторизация (mock-сессия через httpOnly cookie)
- 👤 `/account`, `/account/courses`, `/account/payments`, `/account/schedule` — личный кабинет
- 🛠 `/admin`, `/admin/schedule`, `/admin/content`, `/admin/users`, `/admin/tariffs`, `/admin/stats`, `/admin/log` — админ-панель
   - `/admin` требует `role === "admin"`; все остальные роли редиректятся в `/account`.

Для теста ролей:

- email `admin@yoga-na-kryshe.ru` — вход в админку
- любой другой email (например `test@example.ru`) — вход в личный кабинет

## ⚙️ Переменные окружения

Проект поставляется со всеми моками, которые работают без ключей. Чтобы
подключить реальные сервисы, см. `.env.example`:

| Категория    | Сервис           | Что подключать                          |
|--------------|------------------|------------------------------------------|
| Auth         | Clerk / NextAuth | `NEXT_PUBLIC_CLERK_*` или `NEXTAUTH_*`   |
| БД           | Supabase / Prisma| `NEXT_PUBLIC_SUPABASE_URL`, `DATABASE_URL` |
| Платежи      | Stripe           | `STRIPE_*`                              |
| Telegram     | Telegram Login   | `TELEGRAM_BOT_TOKEN`                    |

## 🔒 Безопасность

Уже встроено в прототип:

- **CSP** (`Content-Security-Policy`) — жёсткий whitelist в `next.config.ts`.
- **HSTS** — `Strict-Transport-Security: max-age=63072000`.
- **X-Frame-Options: DENY** — против клик-джекинга.
- **X-Content-Type-Options: nosniff**.
- **Referrer-Policy: strict-origin-when-cross-origin**.
- **Permissions-Policy** — отключаем камеру/микрофон/геолокацию по умолчанию.
- **COOP: same-origin**.
- **Санитайзер HTML** — `isomorphic-dompurify` для пользовательского контента (отзывы).
- **Zod** — валидация форм и на клиенте, и в server action (двойная защита).
- **Rate-limit** — для `/contact`, `/auth/login`, `/auth/signup` по IP.
- **HttpOnly + SameSite=strict** cookies для сессии, Secure в продакшене.
- **HMAC SHA-256 подпись сессии** (`src/lib/session.ts`) — пользователь не
  может подменить роль в cookie через DevTools (`crypto.timingSafeEqual`
  для защиты от timing-атак). Сгенерируйте ключ: `openssl rand -base64 48`.
- **Mock-аутентификация vs реальная**: прототип принимает любой email; роль
  админа выдаётся только `admin@yoga-na-kryshe.ru`. После подключения
  Clerk/NextAuth/SUPABASE это уйдёт автоматически (admin создаётся через БД).
- **In-memory rate-limit** (`src/lib/rate-limit.ts`) — для одного Node-инстанса.
  На Vercel/serverless замените на Vercel KV или Upstash Redis.
- **CSP**: в текущей версии `script-src` всё ещё содержит `'unsafe-inline'`
  (boot Next.js). После подключения Clerk/Stripe добавьте `middleware.ts` с
  nonce-based CSP и уберите unsafe-inline.
- **Без jQuery, без deprecated-атрибутов** — только современные API.

Что ещё рекомендуется после подключения БД:

- Поменять mock-сессию на JWT-подпись через HMAC (`jose` / NextAuth).
- Добавить **CSRF** для всех state-changing API (Next.js Server Actions уже
  защищены на уровне фреймворка от CSRF cross-origin).
- Подключить **2FA** через Clerk / Supabase.
- Прописать **CSP-nonce** после подключения Stripe/Clerk SDK (многие SDK
  требуют `script-src` со списком доменов).

## 🎨 Дизайн-система

- **Палитра**: глубокий индиго (`ink-800`), мягкий голубой (`sky-soft`),
  бирюзовый (`teal-accent`), белый и светло-серый (`cream`, `sand`).
- **Типографика**: Cormorant Garamond (заголовки) + Inter (тело).
- **Анимации**: Framer Motion — entrance, hover, breathe для орбов.
- **Уважение к reduced-motion**: статичные fallback'и для всех анимаций.
- **Премиум-акценты**: тонкие радиальные градиенты в Hero, шумовая текстура,
  мягкие слои тени (`shadow-soft`, `shadow-glow`).

## 🚦 Деплой

Подходит любой Next.js 15 хостинг. Из коробки рекомендуем:

1. **Vercel** — zero-config: `vercel --prod`.
2. **Netlify** — `netlify deploy --prod`.
3. **Self-hosted** — `npm run build && npm run start`, за Nginx с
   HTTPS и заголовками из `next.config.ts`.

### PWA/Security

- `public/robots.txt` разрешает индексацию публичных страниц и запрещает
  `/admin/*`, `/account/*`, `/auth/*`.
- Куки ставятся Secure только в продакшене — `process.env.NODE_ENV`.
- `next.config.ts` отдаёт одинаковые заголовки безопасности для всего,
  включая статические ассеты.

## 🧭 Roadmap

После внедрения ключей следующий шаг:

1. Подключить **Clerk** для авторизации — заменить mock на
   `<ClerkProvider>` в `app/layout.tsx` и `auth()` в server actions.
2. Подключить **Stripe** для платежей; webhooks на `/api/webhooks/stripe`.
3. Подключить **Supabase / Prisma + Postgres** для хранения данных
   (таблицы: `users`, `subscriptions`, `payments`, `classes`, `reviews`).
4. Перейти на **Tailwind Variants** для сложных тем.
5. Добавить **i18n** (ru ↔ en) — Next.js i18n routing.

## 📄 Лицензия

MIT (для кода прототипа). Контент с авторскими правами студии.
