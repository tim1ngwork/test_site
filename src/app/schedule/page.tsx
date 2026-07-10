import type { Metadata } from "next";
import { SCHEDULE } from "@/lib/mock-data";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Clock3, Users2 } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Расписание",
  description: "Расписание занятий «Йоги на крыше» на неделю.",
};

const LEVEL_LABEL = {
  beginner: "Начинающие",
  intermediate: "Средний уровень",
  advanced: "Продвинутые",
} as const;

const DAYS_ORDER = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] as const;

export default function SchedulePage() {
  const grouped = DAYS_ORDER.map((day) => ({
    day,
    items: SCHEDULE.filter((c) => c.day === day),
  })).filter((g) => g.items.length > 0);

  return (
    <article className="container py-20">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
          Расписание
        </p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-ink-800">
          Неделя занятий под куполом
        </h1>
        <p className="mt-5 text-lg text-ink-600">
          Расписание обновляется еженедельно. Свободные места пересчитываются
          автоматически. Если нужно — оставьте заявку, и администратор подберёт
          удобное время.
        </p>
      </header>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        {grouped.map(({ day, items }) => (
          <section key={day} aria-labelledby={`day-${day}`}>
            <h2
              id={`day-${day}`}
              className="font-display text-3xl text-ink-800 mb-4"
            >
              {day}
            </h2>
            <ul className="space-y-3">
              {items.map((c) => (
                <li key={c.id}>
                  <Card>
                    <CardBody className="flex items-center gap-4">
                      <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-ink-50 px-2 py-3 text-center">
                        <Clock3
                          className="h-4 w-4 text-ink-400 mb-1"
                          aria-hidden
                        />
                        <span className="font-display text-xl text-ink-800">
                          {c.time}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-display text-xl text-ink-800">
                          {c.title}
                        </p>
                        <p className="text-sm text-ink-600 mt-0.5">
                          {c.instructor} · {LEVEL_LABEL[c.level]}
                        </p>
                      </div>
                      <div className="hidden sm:flex items-center gap-1 text-xs text-ink-400">
                        <Users2 className="h-4 w-4" aria-hidden />
                        {c.spotsLeft}
                      </div>
                      <Button asChild variant="secondary" size="sm">
                        <Link href="/contact">Записаться</Link>
                      </Button>
                    </CardBody>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
