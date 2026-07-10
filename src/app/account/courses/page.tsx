import Link from "next/link";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TARIFFS, COURSES } from "@/lib/mock-data";
import { Check, GraduationCap } from "lucide-react";

export default function AccountCoursesPage() {
  return (
    <>
      <h1 className="font-display text-4xl text-ink-800">Курсы и абонементы</h1>
      <p className="mt-2 text-ink-600">
        Что у вас уже куплено и что можно приобрести.
      </p>

      <section className="mt-10" aria-labelledby="my-subs">
        <h2
          id="my-subs"
          className="font-display text-2xl text-ink-800 mb-5"
        >
          Активные абонементы
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {TARIFFS.slice(0, 1).map((t) => (
            <Card key={t.id}>
              <CardBody>
                <p className="text-xs uppercase tracking-wider text-teal-accent">
                  активен
                </p>
                <p className="mt-2 font-display text-2xl text-ink-800">
                  {t.name}
                </p>
                <p className="mt-1 text-sm text-ink-600">{t.visits}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-600">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check className="h-4 w-4 mt-0.5 text-teal-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="ghost" size="sm" className="mt-4 px-0">
                  <Link href="/pricing">Продлить →</Link>
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="available">
        <h2
          id="available"
          className="font-display text-2xl text-ink-800 mb-5"
        >
          Доступно для покупки
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {TARIFFS.map((t) => (
            <Card key={t.id}>
              <CardBody>
                <p className="font-display text-xl text-ink-800 inline-flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-teal-accent" aria-hidden />
                  {t.name}
                </p>
                <p className="mt-2 text-sm text-ink-600">{t.visits}</p>
                <Button asChild size="sm" className="mt-4">
                  <Link href="/contact">Оформить</Link>
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="rec-courses">
        <h2
          id="rec-courses"
          className="font-display text-2xl text-ink-800 mb-5"
        >
          Рекомендованные курсы
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {COURSES.slice(0, 4).map((c) => (
            <Card key={c.id}>
              <CardBody>
                <p className="font-display text-xl text-ink-800">{c.title}</p>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                  {c.description}
                </p>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
