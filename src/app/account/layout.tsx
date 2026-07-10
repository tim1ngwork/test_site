import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { verifySession } from "@/lib/session";
import { AccountSidebar } from "./AccountSidebar";

export default async function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  const token = (await cookies()).get("session")?.value;
  const session = verifySession(token);
  if (!session) redirect("/auth/login");

  const email = session.email;
  const name = session.name || email.split("@")[0] || "Студент";
  const role: "admin" | "student" = session.role;

  return (
    <div className="container py-12 grid gap-8 md:grid-cols-[260px_1fr]">
      <AccountSidebar name={name} email={email} role={role} />
      <section className="min-w-0">{children}</section>
    </div>
  );
}
