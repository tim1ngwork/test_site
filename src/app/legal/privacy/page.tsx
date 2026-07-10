import type { Metadata } from "next";
import { Card, CardBody } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Как студия «Йога на крыше» обрабатывает персональные данные.",
};

const SECTIONS = [
  {
    title: "Какие данные мы собираем",
    body: "Email и имя для регистрации, история покупок и записей на занятия. Технические данные: IP (только для защиты от спама), агрегированные метрики в Яндекс.Метрике и аналогах.",
  },
  {
    title: "Для чего",
    body: "Чтобы вести ваш кабинет, напоминать о занятиях, обрабатывать платежи и улучшать качество сервиса. Никакого спама и никаких продаж данных третьим лицам.",
  },
  {
    title: "Срок хранения",
    body: "Аккаунт и история хранятся, пока вы не удалите его. После удаления — полная очистка в течение 30 дней, кроме данных, которые обязаны хранить по закону (бухгалтерские документы).",
  },
  {
    title: "Ваши права",
    body: "Вы можете запросить, изменить или удалить свои данные, написав на privacy@yoga-na-kryshe.ru. Срок ответа — 30 дней.",
  },
];

export default function PrivacyPage() {
  return (
    <article className="container py-20 max-w-3xl">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Юридическая информация</p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl text-ink-800">
        Политика конфиденциальности
      </h1>
      <Card className="mt-10">
        <CardBody className="space-y-6">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-2xl text-ink-800">{s.title}</h2>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </CardBody>
      </Card>
    </article>
  );
}
