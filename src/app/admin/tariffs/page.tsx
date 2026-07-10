import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TARIFFS } from "@/lib/mock-data";
import { formatRub } from "@/lib/utils";
import { Plus, Pencil } from "lucide-react";

export default function AdminTariffsPage() {
  return (
    <>
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
            Тарифы и курсы
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink-800">
            Каталог услуг
          </h1>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4" aria-hidden /> Новый тариф
        </Button>
      </header>

      <Card className="mt-8 p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/60 text-ink-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-4">Название</th>
              <th className="text-left p-4">Объём</th>
              <th className="text-right p-4">Цена</th>
              <th className="text-right p-4">Действия</th>
            </tr>
          </thead>
          <tbody>
            {TARIFFS.map((t) => (
              <tr key={t.id} className="border-t border-ink-100/70">
                <td className="p-4 font-medium text-ink-800">{t.name}</td>
                <td className="p-4 text-ink-600">{t.visits}</td>
                <td className="p-4 text-right text-ink-800">
                  {formatRub(t.price)}
                </td>
                <td className="p-4 text-right">
                  <button
                    className="rounded-full p-2 text-ink-600 hover:bg-ink-50 hover:text-ink-800"
                    aria-label="Редактировать тариф"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
