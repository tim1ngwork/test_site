import Link from "next/link";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О проекте" },
  { href: "/schedule", label: "Расписание" },
  { href: "/pricing", label: "Тарифы" },
  { href: "/reviews", label: "Отзывы" },
  { href: "/contact", label: "Контакты" },
];

export function Navbar() {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-ink-100/60 bg-cream/80",
        "backdrop-blur supports-[backdrop-filter]:bg-cream/65",
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <span
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-ink-800 to-teal-accent text-white font-display text-lg"
          >
            ॐ
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg text-ink-800">
              Йога на крыше
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink-400">
              wellness · Москва
            </span>
          </span>
        </Link>

        <nav aria-label="Главное меню" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm text-ink-600",
                    "hover:bg-ink-50 hover:text-ink-800 transition-colors no-underline",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/auth/sign-in"
            className={cn(
              "rounded-full px-4 py-2 text-sm text-ink-600 hidden sm:inline-block no-underline",
              "hover:text-ink-800 transition-colors",
            )}
          >
            Войти
          </Link>
          <Link
            href="/pricing"
            className={cn(
              "inline-flex items-center rounded-full bg-ink-800 px-5 py-2.5",
              "text-sm text-white shadow-soft hover:shadow-glow transition-shadow no-underline",
            )}
          >
            Записаться
          </Link>
        </div>
      </div>
    </header>
  );
}
