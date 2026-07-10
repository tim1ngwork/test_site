import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Edit3 } from "lucide-react";

const CONTENT_PAGES = [
  { path: "/", title: "Главная: Hero-заголовок" },
  { path: "/about", title: "О проекте: блок ценностей" },
  { path: "/pricing", title: "Тарифы: описание пакета 10 занятий" },
  { path: "/contact", title: "Контакты: приветственное сообщение" },
];

export default function AdminContentPage() {
  return (
    <>
      <header>
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Контент</p>
        <h1 className="mt-2 font-display text-4xl text-ink-800">
          Тексты и страницы
        </h1>
        <p className="mt-2 text-ink-600">
          Редактирование Hero, блоков «О проекте» и тарифов без разработчика.
        </p>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {CONTENT_PAGES.map((p) => (
          <Card key={p.path}>
            <CardHeader>
              <p className="text-xs uppercase tracking-wider text-ink-400">
                {p.path}
              </p>
              <p className="mt-1 font-display text-xl text-ink-800">{p.title}</p>
            </CardHeader>
            <CardBody className="flex items-center justify-between">
              <span className="text-sm text-ink-600">Последнее изменение: —</span>
              <Button variant="secondary" size="sm">
                <Edit3 className="h-4 w-4" aria-hidden /> Редактировать
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>

      <p className="mt-6 text-xs text-ink-400">
        CMS-API: <code>GET /api/admin/content?path=…</code> · мутации защищены
        CSRF-токеном и проверкой роли.
      </p>
    </>
  );
}
