import Link from "next/link";
import { SCHEDULE } from "@/lib/mock-data";
import { Card, CardBody } from "@/components/ui/Card";
import { ArrowRight, Clock3, Users2 } from "lucide-react";

const SOON = SCHEDULE.slice(0, 6);

export function SchedulePreview() {
  return (
    <section
      id="schedule-preview"
      className="py-24 bg-white/60 border-y border-ink-100/60"
      aria-labelledby="schedule-heading"
    >
      <div className="container">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
              Расписание
            </p>
            <h2
              id="schedule-heading"
              className="mt-3 font-display text-4xl md:text-5xl text-ink-800"
            >
              Ближайшие занятия
            </h2>
          </div>
          <Link
            href="/schedule"
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-ink-800 hover:text-ink-600 no-underline"
          >
            Всё расписание
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SOON.map((c) => (
            <li key={c.id}>
              <Card>
                <CardBody>
                  <div className="flex items-center justify-between text-xs text-ink-400">
                    <span>{c.day}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden /> {c.time}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-2xl text-ink-800">
                    {c.title}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-sm text-ink-600">
                    <span>{c.instructor}</span>
                    <span className="inline-flex items-center gap-1 text-ink-400">
                      <Users2 className="h-4 w-4" aria-hidden />
                      осталось {c.spotsLeft}
                    </span>
                  </div>
                </CardBody>
              </Card>
            </li>
          ))}
        </ul>

        <div className="mt-10 md:hidden">
          <Link
            href="/schedule"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-800"
          >
            Всё расписание <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
