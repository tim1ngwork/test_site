import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { Card, CardBody } from "@/components/ui/Card";
import { Mail, MapPin, MessageSquare, Phone, Send, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Связаться со студией «Йога на крыше».",
};

const CHANNELS = [
  {
    Icon: Mail,
    title: "Почта",
    body: "hello@yoga-na-kryshe.ru",
    href: "mailto:hello@yoga-na-kryshe.ru",
  },
  {
    Icon: Phone,
    title: "Телефон",
    body: "+7 (495) 000-00-00",
    href: "tel:+74950000000",
  },
  {
    Icon: Send,
    title: "Telegram",
    body: "@yoga_na_kryshe",
    href: "https://t.me/yoga_na_kryshe",
  },
  {
    Icon: MessageSquare,
    title: "WhatsApp",
    body: "Быстрая запись",
    href: "https://wa.me/74950000000",
  },
] as const;

export default function ContactPage() {
  return (
    <article className="container py-20">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Контакты</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-ink-800">
          Свяжитесь с нами — мы ответим в течение дня
        </h1>
        <p className="mt-5 text-lg text-ink-600">
          Если у вас есть медицинские вопросы или особые пожелания — укажите
          это в форме. Администратор подберёт подходящее занятие и время.
        </p>
      </header>

      <div className="mt-14 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <ContactForm />

        <aside className="space-y-4">
          <Card>
            <CardBody>
              <p className="font-display text-xl text-ink-800 inline-flex items-center gap-2">
                <MapPin className="h-5 w-5 text-teal-accent" aria-hidden /> Адрес
              </p>
              <p className="mt-3 text-sm text-ink-600">
                Москва, центр · 5 минут от метро «Красные Ворота».
              </p>
              <p className="mt-1 text-xs text-ink-400">
                Точный адрес высылаем после подтверждения записи.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="space-y-4">
              <p className="font-display text-xl text-ink-800 inline-flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-teal-accent" aria-hidden />
                Другие каналы
              </p>
              <ul className="space-y-3">
                {CHANNELS.map(({ Icon, title, body, href }) => (
                  <li key={title} className="flex items-start gap-3 text-sm">
                    <Icon
                      className="h-5 w-5 mt-0.5 text-teal-accent shrink-0"
                      aria-hidden
                    />
                    <div>
                      <p className="font-medium text-ink-800">{title}</p>
                      <a
                        href={href}
                        rel="noopener noreferrer"
                        className="text-ink-600 hover:underline break-all"
                      >
                        {body}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </aside>
      </div>
    </article>
  );
}
