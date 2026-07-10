import crypto from "node:crypto";

/**
 * Подписанная сессионная cookie.
 *
 * Формат: <base64url(json)>.<base64url(hmac)>
 *
 * Cookie хранится на клиенте в httpOnly-варианте (см. auth/actions.ts),
 * поэтому пользователь не может её подсмотреть, но МОЖЕТ перезаписать через
 * DevTools. Без подписи это привело бы к тривиальному повышению роли
 * (student → admin). HMAC-SHA256 + сравнение в constant-time закрывает это.
 */

export interface SessionPayload {
  email: string;
  name: string;
  role: "student" | "admin";
  iat: number; // issued at (ms)
}

const ALG = "sha256";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 дней

function getSecret(): string {
  const secret =
    process.env.SESSION_SECRET ?? process.env.NEXTAUTH_SECRET ?? "";
  if (secret.length >= 32) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SESSION_SECRET (>=32 chars) обязателен в продакшене. " +
        "Сгенерируйте: openssl rand -base64 48",
    );
  }
  // Только для dev/protype. В проде бросит исключение через условие выше.
  return "dev-only-do-not-use-in-prod-padding-padding-32";
}

function toB64Url(input: string): string {
  return Buffer.from(input, "utf8").toString("base64url");
}

function fromB64Url(b64: string): Buffer {
  return Buffer.from(b64, "base64url");
}

export function signSession(
  payload: Omit<SessionPayload, "iat">,
): string {
  const iat = Date.now();
  const data: SessionPayload = { ...payload, iat };
  const body = toB64Url(JSON.stringify(data));
  const sig = crypto
    .createHmac(ALG, getSecret())
    .update(body)
    .digest("base64url");
  return `${body}.${sig}`;
}

export function verifySession(token: string | undefined): SessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;

  const expected = crypto
    .createHmac(ALG, getSecret())
    .update(body)
    .digest("base64url");

  // Constant-time сравнение против timing-атак.
  if (
    sig.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(fromB64Url(body).toString("utf8")) as SessionPayload;
    if (Date.now() - parsed.iat > MAX_AGE_MS) return null;
    // Sanity-проверка типа роли — если кто-то подделает payload в обход HMAC,
    // мы всё равно ограничим валидные значения.
    if (parsed.role !== "student" && parsed.role !== "admin") return null;
    return parsed;
  } catch {
    return null;
  }
}
