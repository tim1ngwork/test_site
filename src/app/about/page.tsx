import type { Metadata } from "next";
import { Card, CardBody } from "@/components/ui/Card";
import { Separator } from "@/components/ui/Separator";

export const metadata: Metadata = {
  title: "О проекте",
  description: "О студии, инструкторах и подходе «Йоги на крыше».",
};

const VALUES = [
  {
    title: "Безопасная практика",
    body: "Мы работаем без агрессивных элементов: без стоек на голове в первые месяцы, без резких скруток, без завышенных обещаний.",
  },
  {
    title: "Уважение к телу",
    body: "Каждое занятие начинается с разогрева и дыхательных упражнений, уважаем ваши ограничения и текущее состояние.",
  },
  {
    title: "Тишина и воздух",
    body: "Занятия проходят под прозрачным куполом с естественным светом, без громкой музыки и запахов.",
  },
];

const TEAM = [
  {
    name: "Алина К.",
    role: "Старший инструктор",
    bio: "12 лет практики, сертификации Yoga Alliance (RYT-500). Специализация — мягкая хатха и работа с новичками.",
  },
  {
    name: "Игорь М.",
    role: "Инструктор виньясы",
    bio: "Опыт в динамической практике 7 лет. Преподаёт флоу среднего уровня, делает акцент на дыхании и ритме.",
  },
  {
    name: "Анна С.",
    role: "Инструктор инь-йоги",
    bio: "Инь-йога и восстановительные практики. Помогает при хронической усталости, бессоннице и стрессе.",
  },
];

export default function AboutPage() {
  return (
    <article className="container py-20">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">О проекте</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-ink-800">
          Студия практики и тишины на крыше
        </h1>
        <p className="mt-6 text-lg text-ink-600">
          Мы сделали «Йогу на крыше» для тех, кто хочет вернуться к своему ритму.
          Без мишуры и громких обещаний — только внимательная работа с телом,
          дыханием и вниманием.
        </p>
      </header>

      <Separator className="my-16" />

      <section aria-labelledby="values-heading" className="grid gap-6 md:grid-cols-3">
        <h2 id="values-heading" className="sr-only">
          Наши ценности
        </h2>
        {VALUES.map((v) => (
          <Card key={v.title}>
            <CardBody>
              <p className="font-display text-2xl text-ink-800">{v.title}</p>
              <p className="mt-3 text-sm text-ink-600 leading-relaxed">{v.body}</p>
            </CardBody>
          </Card>
        ))}
      </section>

      <Separator className="my-16" />

      <section aria-labelledby="team-heading">
        <h2
          id="team-heading"
          className="font-display text-4xl text-ink-800 mb-10"
        >
          Команда инструкторов
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {TEAM.map((t) => (
            <Card key={t.name}>
              <CardBody>
                <p className="font-display text-2xl text-ink-800">{t.name}</p>
                <p className="text-xs uppercase tracking-wider text-ink-400 mt-1">
                  {t.role}
                </p>
                <p className="mt-4 text-sm text-ink-600 leading-relaxed">
                  {t.bio}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>
    </article>
  );
}
