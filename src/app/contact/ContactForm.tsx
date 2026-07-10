"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema, type ContactInput } from "@/lib/validation";
import { submitContactForm } from "./actions";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Label } from "@/components/ui/Input";
import { CheckCircle2, AlertTriangle } from "lucide-react";

// Регистрируем темы сообщений — будем отображать в списке.
const TOPICS = [
  { value: "classes", label: "Запись на занятие" },
  { value: "subscriptions", label: "Тарифы и абонементы" },
  { value: "press", label: "Пресса и медиа" },
  { value: "partnership", label: "Партнёрство" },
  { value: "other", label: "Другое" },
] as const;

export function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<
    { kind: "ok"; message: string } | { kind: "err"; message: string } | null
  >(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { topic: "classes" },
  });

  function onSubmit(data: ContactInput) {
    startTransition(async () => {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => fd.append(k, String(v)));
      const result = await submitContactForm(fd);
      if (result.ok) {
        setStatus({
          kind: "ok",
          message: "Спасибо! Мы получили сообщение и скоро ответим.",
        });
        reset();
      } else {
        setStatus({
          kind: "err",
          message: result.error ?? "Не удалось отправить сообщение.",
        });
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl2 border border-ink-100/70 bg-white p-8 shadow-soft space-y-5"
      noValidate
      aria-labelledby="contact-form-heading"
    >
      <h2
        id="contact-form-heading"
        className="font-display text-2xl text-ink-800"
      >
        Написать нам
      </h2>

      <div>
        <Label htmlFor="name">Имя</Label>
        <Input
          id="name"
          autoComplete="name"
          {...register("name")}
          invalid={!!errors.name}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
          invalid={!!errors.email}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="topic">Тема</Label>
        <select
          id="topic"
          {...register("topic")}
          className="h-11 w-full rounded-xl border border-ink-100 bg-white/80 px-4 text-sm text-ink-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-200"
        >
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p className="mt-1 text-xs text-red-500">{errors.topic.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="message">Сообщение</Label>
        <Textarea
          id="message"
          {...register("message")}
          invalid={!!errors.message}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Отправляем…" : "Отправить"}
        </Button>
        <p className="text-xs text-ink-400">
          Нажимая «Отправить», вы соглашаетесь с обработкой персональных данных.
        </p>
      </div>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={
            "flex items-center gap-2 rounded-xl p-3 text-sm " +
            (status.kind === "ok"
              ? "bg-teal-glow/40 text-ink-800"
              : "bg-red-50 text-red-600")
          }
        >
          {status.kind === "ok" ? (
            <CheckCircle2 className="h-4 w-4" aria-hidden />
          ) : (
            <AlertTriangle className="h-4 w-4" aria-hidden />
          )}
          {status.message}
        </div>
      )}
    </form>
  );
}
