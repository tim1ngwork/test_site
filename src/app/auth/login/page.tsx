import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Войти",
  description: "Вход в личный кабинет «Йоги на крыше».",
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const next = params.next ?? "";

  return (
    <section className="container max-w-md py-16">
      <h1 className="font-display text-3xl text-ink-800">Вход</h1>
      <p className="mt-2 text-ink-600">
        Для тестового входа используйте{" "}
        <code className="rounded bg-sand px-1.5 py-0.5 text-sm">
          admin@yoga-na-kryshe.ru
        </code>{" "}
        — любой пароль длиной от 8 символов. Другие email попадут в обычный
        кабинет.
      </p>

      <LoginForm next={next} />

      <p className="mt-6 text-sm text-ink-400">
        Нет аккаунта?{" "}
        <Link href="/contact" className="text-ink-800 hover:underline">
          Напишите нам
        </Link>
        .
      </p>
    </section>
  );
}
