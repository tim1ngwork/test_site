import { Card, CardBody } from "@/components/ui/Card";

// Демо audit-log; в проде — append-only таблица `audit_events`.
const EVENTS = [
  {
    when: "2026-06-01 14:21",
    who: "admin@yoga-na-kryshe.ru",
    what: "Создан тариф «Летний интенсив»",
  },
  {
    when: "2026-06-02 10:05",
    who: "admin@yoga-na-kryshe.ru",
    what: "Обновлено расписание (Пн 19:00)",
  },
  {
    when: "2026-06-03 11:18",
    who: "admin@yoga-na-kryshe.ru",
    what: "Одобрен отзыв r-3",
  },
];

export default function AdminLogPage() {
  return (
    <>
      <header>
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
          Аудит-лог
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink-800">
          История изменений
        </h1>
      </header>

      <Card className="mt-8 p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/60 text-ink-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-4">Когда</th>
              <th className="text-left p-4">Кто</th>
              <th className="text-left p-4">Что</th>
            </tr>
          </thead>
          <tbody>
            {EVENTS.map((e, i) => (
              <tr key={i} className="border-t border-ink-100/70">
                <td className="p-4 text-ink-800 whitespace-nowrap">{e.when}</td>
                <td className="p-4 text-ink-600">{e.who}</td>
                <td className="p-4 text-ink-800">{e.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
