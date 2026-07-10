import Link from "next/link";
import { TARIFFS } from "@/lib/mock-data";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatRub } from "@/lib/utils";
import { ArrowRight, Sparkles } from "lucide-react";

const FEATURED = TARIFFS.slice(0, 3);

export function PricingPreview() {
  return (
    <section
      id="pricing-preview"
      className="py-24"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
            Тарифы
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 font-display text-4xl md:text-5xl text-ink-800"
          >
            Гибкие варианты участия
          </h2>
          <p className="mt-4 text-ink-600">
            Разовые занятия для тех, кто пробует, абонементы для регулярной
            практики и интенсивы для глубокого погружения.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FEATURED.map((t) => (
            <Card
              key={t.id}
              className={
                t.highlight
                  ? "ring-2 ring-teal-accent/40 bg-gradient-to-b from-white to-sky-mist/40"
                  : ""
              }
            >
              <CardBody className="space-y-5">
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl text-ink-800">
                    {t.name}
                  </p>
                  {t.highlight && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-accent/30 px-3 py-1 text-xs text-ink-800">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden /> популярный
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-display text-4xl text-ink-800">
                    {formatRub(t.price)}
                  </p>
                  <p className="mt-1 text-sm text-ink-400">{t.visits}</p>
                </div>
                <ul className="space-y-2 text-sm text-ink-600">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span
                        aria-hidden
                        className="mt-1 h-1.5 w-1.5 rounded-full bg-teal-accent"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={t.highlight ? "primary" : "secondary"}>
                  <Link href="/contact">Записаться</Link>
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-800 no-underline hover:text-ink-600"
          >
            Сравнить все тарифы
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
