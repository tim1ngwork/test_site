"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE = "session";

/**
 * Выход из учётки: чистим HMAC-куки и кидаем на главную.
 * redirect() бросает NEXT_REDIRECT — функция корректно типизирована как never.
 */
export async function logoutAction(): Promise<never> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  redirect("/");
}
