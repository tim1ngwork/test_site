import { Card, CardBody } from "@/components/ui/Card";
import { SCHEDULE } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Clock3, MapPin, Users2 } from "lucide-react";

// Заглушка моих занятий — в проде фильтруем SCHEDULE по userId.
const MINE = SCHEDULE.slice(0, 4);
const PAST = SCHEDULE.slice(4, 6);

export default function AccountSchedulePage() {
  return (
    <>
      <h1 className="font-display text-4xl text-ink-800">Мои занятия</h1>
      <p className="mt-2 text-ink-600">
        Ближайшие записи и история посещений.
      </p>

      <section className="mt-10" aria-labelledby="upcoming">
        <h2 id="upcoming" className="font-display text-2xl text-ink-800 mb-5">
          Ближайшие
        </h2>
        <ul className="space-y-3">
          {MINE.map((c) => (
            <li key={c.id}>
              <Card>
                <CardBody className="flex items-center gap-4">
                  <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-ink-50 px-2 py-3 text-center">
                    <span className="text-xs uppercase tracking-wider text-ink-400">
                      {c.day}
                    </span>
                    <span className="font-display text-xl text-ink-800">
                      {c.time}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-ink-800">{c.title}</p>
                    <p className="text-sm text-ink-600">{c.instructor}</p>
                    <p className="mt-1 inline-flex items-center gap-2 text-xs text-ink-400">
                      <MapPin className="h-3 w-3" aria-hidden /> Купол ·
                      <Users2 className="h-3 w-3" aria-hidden /> осталось {c.spotsLeft}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      Перенести
                    </Button>
                    <Button variant="outline" size="sm">
                      Отменить
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="past">
        <h2 id="past" className="font-display text-2xl text-ink-800 mb-5">
          Прошедшие
        </h2>
        <ul className="space-y-3">
          {PAST.map((c) => (
            <li key={c.id}>
              <Card className="bg-white/60">
                <CardBody className="flex items-center gap-4 opacity-80">
                  <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-ink-50 px-2 py-3 text-center">
                    <Clock3 className="h-3.5 w-3.5 text-ink-400 mb-1" aria-hidden />
                    <span className="text-xs text-ink-400">{c.day}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-ink-800">{c.title}</p>
                    <p className="text-sm text-ink-600">{c.instructor}</p>
                  </div>
                  <span className="text-xs text-ink-400">посещено</span>
                </CardBody>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
