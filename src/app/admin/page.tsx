import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ADMIN_STATS, SCHEDULE } from "@/lib/mock-data";
import { formatRub } from "@/lib/utils";
import { ArrowUpRight, Calendar, Coins, Sparkles, Users } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <>
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
            Обзор
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink-800">
            Сводка дня
          </h1>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/schedule">
            Обновить расписание <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          Icon={Coins}
          label="Выручка за месяц"
          value={formatRub(ADMIN_STATS.monthlyRevenue)}
        />
        <Stat
          Icon={Users}
          label="Активные студенты"
          value={String(ADMIN_STATS.activeStudents)}
        />
        <Stat
          Icon={Calendar}
          label="Занятий на неделе"
          value={String(ADMIN_STATS.classesThisWeek)}
        />
        <Stat Icon={Sparkles} label="Средний рейтинг" value="4.9 / 5" />
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="font-display text-2xl text-ink-800">
              Ближайшие занятия
            </h2>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3">
              {SCHEDULE.slice(0, 4).map((c) => (
                <li
                  key={c.id}
                  className="flex items-center justify-between border-b border-ink-100/60 pb-2 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-ink-800">{c.title}</p>
                    <p className="text-sm text-ink-600">
                      {c.day} · {c.time} · {c.instructor}
                    </p>
                  </div>
                  <span className="text-xs text-ink-400">
                    осталось {c.spotsLeft}
                  </span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-display text-2xl text-ink-800">
              Что сделать сегодня
            </h2>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3 text-sm text-ink-600">
              <li>· Одобрить 2 новых отзыва в разделе «Отзывы».</li>
              <li>· Подтвердить оплату интенсива на июль.</li>
              <li>· Обновить текст Hero на главной к пятнице.</li>
              <li>· Подготовить рассылку активным студентам.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </>
  );
}

function Stat({
  Icon,
  label,
  value,
}: {
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  value: string;
}) {
  return (
    <Card>
      <CardBody className="flex items-center gap-3">
        <span
          aria-hidden
          className="grid h-10 w-10 place-items-center rounded-xl bg-teal-accent/30 text-ink-800"
        >
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs uppercase tracking-wider text-ink-400">{label}</p>
          <p className="font-display text-2xl text-ink-800">{value}</p>
        </div>
      </CardBody>
    </Card>
  );
}
