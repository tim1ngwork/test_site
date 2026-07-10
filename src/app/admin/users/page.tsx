import { Card } from "@/components/ui/Card";
import { Search } from "lucide-react";

// Демо-список пользователей; в проде — table users из БД.
const USERS = [
  { id: "u_1", email: "maria@example.com", name: "Мария", status: "active" },
  { id: "u_2", email: "dmitry@example.com", name: "Дмитрий", status: "active" },
  { id: "u_3", email: "olga@example.com", name: "Ольга", status: "active" },
  { id: "u_4", email: "ekaterina@example.com", name: "Екатерина", status: "frozen" },
  { id: "u_5", email: "igor@example.com", name: "Игорь", status: "active" },
];

const STATUS_STYLE = {
  active: "text-teal-accent bg-teal-glow/40",
  frozen: "text-ink-400 bg-ink-50",
  expired: "text-red-500 bg-red-50",
} as const;

const STATUS_LABEL = {
  active: "Активен",
  frozen: "Заморожен",
  expired: "Истёк",
} as const;

export default function AdminUsersPage() {
  return (
    <>
      <header>
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
          Пользователи
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink-800">
          Все аккаунты
        </h1>
      </header>

      <div className="mt-6 flex items-center gap-2 max-w-md">
        <Search className="h-4 w-4 text-ink-400" aria-hidden />
        <input
          type="search"
          aria-label="Поиск пользователей"
          placeholder="Поиск по имени или email…"
          className="h-10 w-full rounded-xl border border-ink-100 bg-white/80 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-200"
        />
      </div>

      <Card className="mt-6 p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/60 text-ink-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-4">Имя</th>
              <th className="text-left p-4">Email</th>
              <th className="text-right p-4">Статус</th>
              <th className="text-right p-4"></th>
            </tr>
          </thead>
          <tbody>
            {USERS.map((u) => (
              <tr key={u.id} className="border-t border-ink-100/70">
                <td className="p-4 font-medium text-ink-800">{u.name}</td>
                <td className="p-4 text-ink-600">{u.email}</td>
                <td className="p-4 text-right">
                  <span
                    className={
                      "inline-flex items-center rounded-full px-3 py-1 text-xs " +
                      STATUS_STYLE[u.status as keyof typeof STATUS_STYLE]
                    }
                  >
                    {STATUS_LABEL[u.status as keyof typeof STATUS_LABEL]}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-xs text-ink-600 hover:text-ink-800">
                    История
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
