"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { signSession } from "@/lib/session";
import { rateLimit, getIp } from "@/lib/rate-limit";

const LoginSchema = z.object({
  email: z.string().email("Введите корректный email"),
  password: z.string().min(8, "Минимум 8 символов"),
  next: z.string().optional(),
});

const SESSION_COOKIE = "session";
const ADMIN_EMAIL = "admin@yoga-na-kryshe.ru";

export interface LoginState {
  ok: boolean;
  error?: string;
}

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });

  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { ok: false, error: first?.message ?? "Некорректные данные" };
  }

  const ip = getIp(await headers());
  const rl = rateLimit(ip, "login", 10, 60_000);
  if (!rl.allowed) {
    return { ok: false, error: "Слишком много попыток. Подождите минуту." };
  }

  const email = parsed.data.email.trim().toLowerCase();
  const isAdmin = email === ADMIN_EMAIL;
  const role: "admin" | "student" = isAdmin ? "admin" : "student";
  const name = email.split("@")[0];

  // Mock-прототип: поле password — декоративное. Любой пароль длиной от 8
  // символов проходит. Admin определяется только по e-mail; credentials
  // не сверяются. В продакшене этот блок заменяется на bcrypt.verify() +
  // lookup по таблице users, а роль подтягивается из БД, а не из константы.
  const token = signSession({ email, name, role });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  const dest =
    parsed.data.next && parsed.data.next.startsWith("/")
      ? parsed.data.next
      : role === "admin"
        ? "/admin"
        : "/account";
  redirect(dest);
}
