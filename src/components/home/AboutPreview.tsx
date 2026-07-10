import Link from "next/link";
import { Card, CardBody } from "@/components/ui/Card";
import { ArrowRight } from "lucide-react";

const HIGHLIGHTS = [
  {
    title: "Под тёплым куполом",
    body:
      "Прозрачный купол укрывает практику от дождя и снега, сохраняя свет и вид на город.",
  },
  {
    title: "Утро и вечер",
    body:
      "Утренние занятия помогают мягко начать день, вечерние — снять напряжение после работы.",
  },
  {
    title: "Внимательная команда",
    body:
      "Сертифицированные инструкторы с медицинской и спортивной подготовкой, без агрессивного подхода.",
  },
];

export function AboutPreview() {
  return (
    <section id="about-preview" className="py-24" aria-labelledby="about-heading">
      <div className="container grid gap-12 md:grid-cols-[1.05fr_1fr] items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-400">
            О проекте
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-display text-4xl md:text-5xl text-ink-800"
          >
            Место, где тело и дыхание возвращаются к естественному ритму
          </h2>
          <p className="mt-5 text-lg text-ink-600 max-w-xl">
            «Йога на крыше» — небольшая студия на крыше в центре Москвы. Мы
            работаем в спокойном темпе, уделяем внимание дыханию и осанке, не
            обещаем чудес и не навязываем философию — только практику, которая
            помогает чувствовать себя лучше сегодня.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink-800 hover:text-ink-600 no-underline"
          >
            Подробнее о студии
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-4">
          {HIGHLIGHTS.map((h) => (
            <Card key={h.title}>
              <CardBody>
                <p className="font-display text-xl text-ink-800">{h.title}</p>
                <p className="mt-2 text-sm text-ink-600">{h.body}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
