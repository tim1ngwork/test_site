"use server";

import { headers } from "next/headers";
import { ContactSchema } from "@/lib/validation";
import { sanitizePlainText } from "@/lib/sanitize";
import { rateLimit, getIp } from "@/lib/rate-limit";

export type SubmitResult = { ok: true } | { ok: false; error: string };

/**
 * Server Action, вызываемая клиентской формой.
 * Шаги:
 * 1) Валидация Zod (повторно, на сервере — клиентскую валидацию можно обходить).
 * 2) Санитизация текстов (DOMPurify).
 * 3) Anti-spam: rate-limit по IP (5 обращений / минуту).
 * 4) Запись в БД / отправка в Telegram / e-mail — подключается на этапе интеграции.
 */
export async function submitContactForm(
  formData: FormData,
): Promise<SubmitResult> {
  // 1. Rate-limit: 5 запросов в минуту с одного IP.
  const ip = getIp(await headers());
  const limit = rateLimit(ip, "contact", 5, 60_000);
  if (!limit.allowed) {
    return {
      ok: false,
      error: "Слишком много сообщений. Попробуйте через минуту.",
    };
  }

  // 2. Валидация.
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    topic: String(formData.get("topic") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Проверьте правильность заполнения полей.",
    };
  }

  // 3. Санитизация текстов (DOMPurify).
  const clean = {
    name: sanitizePlainText(parsed.data.name).trim(),
    email: parsed.data.email.trim().toLowerCase(),
    topic: parsed.data.topic,
    message: sanitizePlainText(parsed.data.message).trim(),
  };

  // 4. Здесь — запись в БД, отправка email/Telegram.
  //    Для прототипа просто логируем во внешнюю систему (Vercel logs).
  //    В проде замените на интеграцию через выбранного провайдера.
  // eslint-disable-next-line no-console
  console.log("[contact] new message", {
    ...clean,
    fromIp: ip.replace(/\.\d+$/, ".x"), // маскируем последний октет
  });

  return { ok: true };
}
