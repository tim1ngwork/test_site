import type { Metadata } from "next";
import { TARIFFS, COURSES } from "@/lib/mock-data";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatRub } from "@/lib/utils";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Тарифы и курсы",
  description: "Тарифы, абонементы и курсы «Йоги на крыше».",
};

const FAQS = [
  {
    q: "Можно ли заморозить абонемент?",
    a: "Да, абонемент на месяц можно заморозить до 7 дней. Для этого свяжитесь с администратором.",
  },
  {
    q: "Подходит ли занятие новичку без опыта?",
    a: "Хатха и инь-йога подходят для начинающих. На первом занятии расскажем про опоры и безопасные модификации асан.",
  },
  {
    q: "Что взять с собой?",
    a: "Всё включено: коврик, опоры, пледы. Приходите в удобной одежде, не стесняющей движение.",
  },
  {
    q: "Можно ли отменить занятие?",
    a: "Да, до 6 часов до начала. Поздняя отмена списывает одно посещение из абонемента.",
  },
];

export default function PricingPage() {
  return (
    <article className="container py-20">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
          Тарифы и курсы
        </p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-ink-800">
          Прозрачные тарифы без скрытых списаний
        </h1>
        <p className="mt-5 text-lg text-ink-600">
          Выберите разовое занятие, ежемесячный абонемент или глубокий
          интенсив. Все тарифы включают коврики, опоры и доступ к чаю после
          практики.
        </p>
      </header>

      <section
        className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        aria-label="Доступные тарифы"
      >
        {TARIFFS.map((t) => (
          <Card
            key={t.id}
            className={
              t.highlight
                ? "ring-2 ring-teal-accent/40 bg-gradient-to-b from-white to-sky-mist/40"
                : ""
            }
          >
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-display text-2xl text-ink-800">{t.name}</p>
                {t.highlight && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-accent/30 px-3 py-1 text-xs text-ink-800">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden /> популярный
                  </span>
                )}
              </div>
              <p className="font-display text-3xl text-ink-800">
                {formatRub(t.price)}
              </p>
              <p className="text-sm text-ink-400">{t.visits}</p>
            </CardHeader>
            <CardBody className="space-y-6">
              <ul className="space-y-2 text-sm text-ink-600">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check
                      className="h-4 w-4 mt-0.5 text-teal-accent"
                      aria-hidden
                    />
                    {p}
                  </li>
                ))}
              </ul>
              <Button asChild variant={t.highlight ? "primary" : "secondary"}>
                <Link href="/contact">Выбрать тариф</Link>
              </Button>
            </CardBody>
          </Card>
        ))}
      </section>

      <section className="mt-24" aria-labelledby="courses-heading">
        <h2
          id="courses-heading"
          className="font-display text-4xl text-ink-800 mb-8"
        >
          Курсы и направления
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {COURSES.map((c) => (
            <Card key={c.id}>
              <CardBody>
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl text-ink-800">
                    {c.title}
                  </p>
                  <span className="text-xs uppercase tracking-wider text-ink-400">
                    {c.duration}
                  </span>
                </div>
                <p className="mt-3 text-sm text-ink-600 leading-relaxed">
                  {c.description}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-ink-600">
                  {c.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check
                        className="h-4 w-4 mt-0.5 text-teal-accent"
                        aria-hidden
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-24" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-display text-4xl text-ink-800 mb-8">
          Вопросы и ответы
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map((f) => (
            <Card key={f.q}>
              <CardBody>
                <p className="font-display text-xl text-ink-800">{f.q}</p>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                  {f.a}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>
    </article>
  );
}
