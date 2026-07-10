import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SCHEDULE } from "@/lib/mock-data";
import { Pencil, Trash2, Plus } from "lucide-react";

export default function AdminSchedulePage() {
  return (
    <>
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
            Расписание
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink-800">
            Управление занятиями
          </h1>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4" aria-hidden /> Новое занятие
        </Button>
      </header>

      <Card className="mt-8 p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/60 text-ink-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-4">День</th>
              <th className="text-left p-4">Время</th>
              <th className="text-left p-4">Название</th>
              <th className="text-left p-4">Инструктор</th>
              <th className="text-left p-4">Свободно мест</th>
              <th className="text-right p-4">Действия</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((c) => (
              <tr key={c.id} className="border-t border-ink-100/70">
                <td className="p-4 text-ink-800">{c.day}</td>
                <td className="p-4 text-ink-800">{c.time}</td>
                <td className="p-4 font-medium text-ink-800">{c.title}</td>
                <td className="p-4 text-ink-600">{c.instructor}</td>
                <td className="p-4 text-ink-600">{c.spotsLeft}</td>
                <td className="p-4 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button
                      className="rounded-full p-2 text-ink-600 hover:bg-ink-50 hover:text-ink-800"
                      aria-label="Редактировать"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      className="rounded-full p-2 text-red-500 hover:bg-red-50"
                      aria-label="Удалить"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <p className="mt-4 text-xs text-ink-400">
        Подключение CRUD выполняется через Supabase / Prisma — таблица
        <code className="mx-1">classes</code> с привязкой к инструкторам и куполу.
      </p>
    </>
  );
}
