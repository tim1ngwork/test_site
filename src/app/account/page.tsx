import Link from "next/link";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { SCHEDULE, TARIFFS } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Calendar, GraduationCap, Sparkles, Wallet } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function AccountDashboardPage() {
  const activeSubs = TARIFFS.slice(0, 1).map((t) => ({
    name: t.name,
    remainingVisits: 6 as const,
    expires: "2026-08-15",
  }));

  const myClasses = SCHEDULE.slice(0, 3);

  return (
    <>
      <h1 className="font-display text-4xl text-ink-800">Добро пожаловать</h1>
      <p className="mt-2 text-ink-600">
        Сводка по вашим абонементам, ближайшим занятиям и платежам.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat Icon={GraduationCap} label="Активный абонемент" value="Месячный" />
        <Stat Icon={Calendar} label="Записи на неделю" value="3" />
        <Stat Icon={Sparkles} label="Осталось посещений" value="6" />
        <Stat Icon={Wallet} label="Всего оплачено" value="8 200 ₽" />
      </div>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="font-display text-2xl text-ink-800">
              Ближайшие занятия
            </h2>
          </CardHeader>
          <CardBody className="space-y-4">
            {myClasses.map((c) => (
              <div key={c.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-ink-800">{c.title}</p>
                  <p className="text-sm text-ink-600">
                    {c.day} · {c.time} · {c.instructor}
                  </p>
                </div>
                <span className="text-xs text-ink-400">
                  {formatDate(new Date(2026, 6, 7 + SCHEDULE.indexOf(c)))}
                </span>
              </div>
            ))}
            <Button asChild variant="ghost" size="sm">
              <Link href="/account/schedule">Все мои занятия →</Link>
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-display text-2xl text-ink-800">
              Активные абонементы
            </h2>
          </CardHeader>
          <CardBody className="space-y-4">
            {activeSubs.map((s) => (
              <div key={s.name} className="space-y-2">
                <p className="font-medium text-ink-800">{s.name}</p>
                <p className="text-sm text-ink-600">
                  Осталось посещений: {s.remainingVisits}. Активен до{" "}
                  {formatDate(s.expires)}.
                </p>
                <Link
                  href="/pricing"
                  className="text-sm text-ink-800 hover:underline"
                >
                  Продлить →
                </Link>
              </div>
            ))}
            <Button asChild variant="ghost" size="sm">
              <Link href="/account/courses">Все курсы →</Link>
            </Button>
          </CardBody>
        </Card>
      </section>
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
