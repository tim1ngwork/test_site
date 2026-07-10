import type { Metadata } from "next";
import { REVIEWS } from "@/lib/mock-data";
import { sanitizeReviewHtml } from "@/lib/sanitize";
import { Card, CardBody } from "@/components/ui/Card";
import { Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Отзывы",
  description: "Отзывы студентов «Йоги на крыше».",
};

export default function ReviewsPage() {
  const avg =
    Math.round(
      (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length) * 10,
    ) / 10;

  return (
    <article className="container py-20">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Отзывы</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl text-ink-800">
          Что говорят наши студенты
        </h1>
        <p className="mt-5 text-lg text-ink-600">
          Средняя оценка — {avg} из 5 на основе {REVIEWS.length} отзывов. Все
          отзывы публикуем с разрешения авторов. Тексты проходят санитизацию
          перед публикацией.
        </p>
      </header>

      <section className="mt-14 grid gap-6 md:grid-cols-2" aria-label="Отзывы">
        {REVIEWS.map((r) => (
          <Card key={r.id}>
            <CardBody>
              <div
                className="flex items-center gap-0.5 text-teal-accent"
                aria-label={`Оценка ${r.rating} из 5`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < r.rating
                        ? "h-4 w-4 fill-teal-accent"
                        : "h-4 w-4 text-ink-100"
                    }
                    aria-hidden
                  />
                ))}
              </div>
              <p className="mt-4 font-display text-xl text-ink-800">{r.title}</p>
              <p
                className="mt-3 text-sm text-ink-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeReviewHtml(r.body) }}
              />
              <p className="mt-5 text-xs uppercase tracking-wider text-ink-400">
                — {r.author} · {new Date(r.date).toLocaleDateString("ru-RU")}
              </p>
            </CardBody>
          </Card>
        ))}
      </section>

      <section className="mt-20">
        <Card>
          <CardBody>
            <p className="font-display text-2xl text-ink-800">
              Хотите оставить отзыв?
            </p>
            <p className="mt-2 text-sm text-ink-600 max-w-xl">
              Если вы уже занимались у нас — напишите ваш отзыв. После модерации
              администратором он появится на этой странице.
            </p>
            <p className="mt-3 text-xs text-ink-400">
              Форма отправки появится после подключения БД (Prisma + PostgreSQL).
              Заглушка UI будет доступна в админ-панели.
            </p>
          </CardBody>
        </Card>
      </section>
    </article>
  );
}
