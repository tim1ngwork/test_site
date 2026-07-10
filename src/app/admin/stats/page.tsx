import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { ADMIN_STATS } from "@/lib/mock-data";
import { formatRub } from "@/lib/utils";

const METRICS = [
  { label: "Выручка за месяц", value: formatRub(ADMIN_STATS.monthlyRevenue) },
  { label: "Активные студенты", value: String(ADMIN_STATS.activeStudents) },
  { label: "Занятий за неделю", value: String(ADMIN_STATS.classesThisWeek) },
  { label: "Средний рейтинг", value: "4.9 / 5" },
  { label: "Возвраты за месяц", value: "1" },
  { label: "Новых подписок", value: "32" },
];

export default function AdminStatsPage() {
  return (
    <>
      <header>
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
          Статистика
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink-800">
          Показатели студии
        </h1>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {METRICS.map((m) => (
          <Card key={m.label}>
            <CardBody>
              <p className="text-xs uppercase tracking-wider text-ink-400">
                {m.label}
              </p>
              <p className="mt-2 font-display text-3xl text-ink-800">
                {m.value}
              </p>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card className="mt-10">
        <CardHeader>
          <h2 className="font-display text-2xl text-ink-800">
            Динамика выручки
          </h2>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-ink-600">
            Графики подключаются через интеграцию со Stripe / Supabase.
            В прототипе UI готов — наполнение появится после привязки ключей.
          </p>
        </CardBody>
      </Card>
    </>
  );
}
