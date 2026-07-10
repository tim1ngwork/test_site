import { Card, CardBody } from "@/components/ui/Card";
import { formatRub, formatDate } from "@/lib/utils";

// Демо-история платежей; в проде заменяется запросом к Stripe через webhook.
const PAYMENTS = [
  {
    id: "pm_1",
    description: "Абонемент на месяц",
    amount: 8200,
    status: "succeeded",
    date: "2026-06-01",
  },
  {
    id: "pm_2",
    description: "Разовое занятие — йога-инь",
    amount: 1400,
    status: "succeeded",
    date: "2026-05-25",
  },
  {
    id: "pm_3",
    description: "Летний интенсив",
    amount: 16900,
    status: "pending",
    date: "2026-05-19",
  },
  {
    id: "pm_4",
    description: "Пакет 10 занятий",
    amount: 11900,
    status: "refunded",
    date: "2026-04-30",
  },
];

const STATUS_LABEL = {
  succeeded: "Оплачен",
  pending: "В обработке",
  refunded: "Возврат",
  failed: "Ошибка",
} as const;

const STATUS_STYLE = {
  succeeded: "text-teal-accent bg-teal-glow/40",
  pending: "text-amber-700 bg-amber-50",
  refunded: "text-ink-400 bg-ink-50",
  failed: "text-red-600 bg-red-50",
} as const;

export default function AccountPaymentsPage() {
  return (
    <>
      <h1 className="font-display text-4xl text-ink-800">История платежей</h1>
      <p className="mt-2 text-ink-600">
        Все списания и возвраты. Документы для бухгалтерии — в личном кабинете.
      </p>

      <Card className="mt-8 p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/60 text-ink-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-4">Описание</th>
              <th className="text-left p-4">Дата</th>
              <th className="text-right p-4">Сумма</th>
              <th className="text-right p-4">Статус</th>
              <th className="text-right p-4"></th>
            </tr>
          </thead>
          <tbody>
            {PAYMENTS.map((p) => (
              <tr
                key={p.id}
                className="border-t border-ink-100/70 last:border-b-0"
              >
                <td className="p-4 text-ink-800">{p.description}</td>
                <td className="p-4 text-ink-600">{formatDate(p.date)}</td>
                <td className="p-4 text-right font-medium text-ink-800">
                  {formatRub(p.amount)}
                </td>
                <td className="p-4 text-right">
                  <span
                    className={
                      "inline-flex items-center rounded-full px-3 py-1 text-xs " +
                      STATUS_STYLE[p.status as keyof typeof STATUS_STYLE]
                    }
                  >
                    {STATUS_LABEL[p.status as keyof typeof STATUS_LABEL]}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-xs text-ink-600 hover:text-ink-800">
                    Чек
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
