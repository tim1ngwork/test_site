"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  ClipboardList,
  Coins,
  LayoutDashboard,
  LineChart,
  ScrollText,
  Users,
  ExternalLink,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SignOutButton } from "@/components/shared/SignOutButton";

type AdminNavItem = {
  href: string;
  label: string;
  Icon: LucideIcon;
  exact?: boolean;
};

const ITEMS: AdminNavItem[] = [
  { href: "/admin", label: "Обзор", Icon: LayoutDashboard, exact: true },
  { href: "/admin/schedule", label: "Расписание", Icon: Calendar },
  { href: "/admin/content", label: "Контент", Icon: ScrollText },
  { href: "/admin/users", label: "Пользователи", Icon: Users },
  { href: "/admin/tariffs", label: "Тарифы и курсы", Icon: Coins },
  { href: "/admin/stats", label: "Статистика", Icon: LineChart },
  { href: "/admin/log", label: "Аудит-лог", Icon: ClipboardList },
];

export function AdminSidebar({ name }: { name: string }) {
  const pathname = usePathname();
  return (
    <aside className="space-y-3">
      <div className="rounded-xl2 bg-ink-800 p-5 text-white shadow-soft">
        <p className="text-xs uppercase tracking-[0.18em] text-teal-accent">
          админ-панель
        </p>
        <p className="mt-2 font-display text-xl">{name}</p>
      </div>

      <nav
        aria-label="Админ-меню"
        className="rounded-xl2 bg-white border border-ink-100/70 shadow-soft p-2"
      >
        <ul className="space-y-1">
          {ITEMS.map(({ href, label, Icon, exact }) => {
            const active = exact ? pathname === href : pathname?.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2 text-sm no-underline",
                    active
                      ? "bg-ink-800 text-white"
                      : "text-ink-600 hover:bg-ink-50/70 hover:text-ink-800",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link
        href="/"
        className="flex items-center gap-2 rounded-xl2 border border-ink-100/70 bg-white/80 px-3 py-2 text-sm text-ink-600 hover:text-ink-800 no-underline"
      >
        <ExternalLink className="h-4 w-4" aria-hidden /> Открыть сайт
      </Link>

      <SignOutButton>
        <button
          type="button"
          className="w-full text-left flex items-center gap-2 rounded-xl2 border border-ink-100/70 bg-white/80 px-3 py-2 text-sm text-ink-600 hover:text-ink-800"
        >
          <LogOut className="h-4 w-4" aria-hidden /> Выйти
        </button>
      </SignOutButton>
    </aside>
  );
}
