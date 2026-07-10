import type { Metadata } from "next";
import { Card, CardBody } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Пользовательское соглашение",
  description: "Правила использования сайта и услуг «Йога на крыше».",
};

const SECTIONS = [
  {
    title: "1. Общие условия",
    body: "Сайт предоставляется студией «Йога на крыше». Используя сайт, вы соглашаетесь с условиями настоящего соглашения. Подробный юридический текст готовится — для прототипа зафиксированы основные правила.",
  },
  {
    title: "2. Запись на занятия",
    body: "Запись фиксируется онлайн. Отмена возможна не позднее чем за 6 часов до начала занятия. При поздней отмене посещение списывается с абонемента.",
  },
  {
    title: "3. Возврат средств",
    body: "Возврат неиспользованных посещений из абонемента возможен в течение 14 дней с момента покупки, за вычетом уже проведённых занятий.",
  },
  {
    title: "4. Безопасность",
    body: "Перед началом практики сообщите инструктору о любых медицинских противопоказаниях. Студия не несёт ответственности за травмы, полученные в результате сокрытия информации о состоянии здоровья.",
  },
];

export default function TermsPage() {
  return (
    <article className="container py-20 max-w-3xl">
      <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Юридическая информация</p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl text-ink-800">
        Пользовательское соглашение
      </h1>
      <Card className="mt-10">
        <CardBody className="space-y-6">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-2xl text-ink-800">{s.title}</h2>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.body}</p>
            </section>
          ))}
          <p className="text-xs text-ink-400 border-t border-ink-100 pt-4 mt-4">
            Полная редакция соглашения готовится юристом и будет опубликована до запуска продакшена.
          </p>
        </CardBody>
      </Card>
    </article>
  );
}
