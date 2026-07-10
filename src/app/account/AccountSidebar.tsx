"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  GraduationCap,
  LayoutDashboard,
  Receipt,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SignOutButton } from "@/components/shared/SignOutButton";

const ITEMS = [
  { href: "/account", label: "Обзор", Icon: LayoutDashboard },
  { href: "/account/courses", label: "Курсы и абонементы", Icon: GraduationCap },
  { href: "/account/schedule", label: "Мои занятия", Icon: Calendar },
  { href: "/account/payments", label: "Платежи", Icon: Receipt },
] as const;

export function AccountSidebar({
  name,
  email,
  role,
}: {
  name: string;
  email: string;
  role: "student" | "admin";
}) {
  const pathname = usePathname();
  return (
    <aside className="space-y-3">
      <div className="rounded-xl2 bg-white p-5 shadow-soft border border-ink-100/70">
        <p className="font-display text-xl text-ink-800">{name}</p>
        <p className="mt-1 text-xs text-ink-400">{email}</p>
        <span className="mt-3 inline-flex items-center rounded-full bg-teal-accent/30 px-3 py-1 text-xs uppercase tracking-wider text-ink-800">
          {role === "admin" ? "администратор" : "студент"}
        </span>
      </div>

      <nav
        aria-label="Личный кабинет"
        className="rounded-xl2 bg-white/80 border border-ink-100/70 shadow-soft p-2"
      >
        <ul className="space-y-1">
          {ITEMS.map(({ href, label, Icon }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2 text-sm no-underline",
                    active
                      ? "bg-ink-50 text-ink-800"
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

      {role === "admin" && (
        <Link
          href="/admin"
          className="block rounded-xl2 bg-ink-800 text-white px-4 py-3 text-sm text-center shadow-soft hover:bg-ink-600 no-underline"
        >
          В админ-панель
        </Link>
      )}

      <SignOutButton>
        <button
          type="button"
          className="w-full text-left flex items-center gap-2 rounded-xl2 border border-ink-100/70 bg-white/80 px-3 py-2 text-sm text-ink-600 hover:text-ink-800 hover:bg-white"
        >
          <LogOut className="h-4 w-4" aria-hidden /> Выйти
        </button>
      </SignOutButton>
    </aside>
  );
}
