import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { verifySession } from "@/lib/session";
import { AdminSidebar } from "./AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Middleware уже редиректит на /auth/login?next=/admin если куки нет.
  // Здесь только роль-проверка: студент — на /account, админ — внутрь.
  const session = verifySession((await cookies()).get("session")?.value);
  if (session?.role !== "admin") redirect("/account");

  const name = session.name || session.email.split("@")[0] || "Администратор";

  return (
    <div className="bg-sand/40 min-h-[calc(100vh-200px)]">
      <div className="container py-10 grid gap-8 lg:grid-cols-[260px_1fr]">
        <AdminSidebar name={name} />
        <section className="min-w-0">{children}</section>
      </div>
    </div>
  );
}
