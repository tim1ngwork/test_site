import Link from "next/link";
import { Separator } from "@/components/ui/Separator";

const COLUMNS = [
  {
    title: "Студия",
    links: [
      { href: "/about", label: "О проекте" },
      { href: "/schedule", label: "Расписание" },
      { href: "/pricing", label: "Тарифы и курсы" },
      { href: "/reviews", label: "Отзывы" },
    ],
  },      {
    title: "Аккаунт",
    links: [
      { href: "/auth/sign-in", label: "Войти" },
      { href: "/auth/sign-up", label: "Регистрация" },
      { href: "/account", label: "Личный кабинет" },
    ],
  },
  {
    title: "Поддержка",
    links: [
      { href: "/contact", label: "Связаться" },
      { href: "/contact", label: "Запись на занятие" },
      { href: "/contact", label: "Корпоративные практики" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink-100/80 bg-sand/60">
      <div className="container py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl text-ink-800">Йога на крыше</p>
          <p className="mt-3 text-sm text-ink-600 max-w-xs">
            Пространство для практики, восстановления и тишины на крыше в Москве.
            Тёплый купол, внимательные инструкторы, спокойный темп.
          </p>
          <p className="mt-4 text-xs text-ink-400">Москва · метро «Красные Ворота»</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400 mb-3">
              {col.title}
            </p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink-600 hover:text-ink-800 no-underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Separator />
      <div className="container py-6 flex flex-col gap-3 text-xs text-ink-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} «Йога на крыше». Все права защищены.</p>
        <div className="flex items-center gap-4">
          <Link href="/legal/privacy" className="hover:text-ink-600 no-underline">
            Политика конфиденциальности
          </Link>
          <Link href="/legal/terms" className="hover:text-ink-600 no-underline">
            Пользовательское соглашение
          </Link>
          <Link href="/legal/offer" className="hover:text-ink-600 no-underline">
            Оферта
          </Link>
        </div>
      </div>
    </footer>
  );
}
